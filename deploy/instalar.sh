#!/usr/bin/env bash
# Instala ou atualiza o FOKE na VPS. Roda na VPS, a partir do pacote que o enviar.ps1 manda.
# Pode rodar quantas vezes quiser: nunca mexe nos dados e só acrescenta o bloco do FOKE no Caddy.
set -euo pipefail

DOMINIO="${DOMINIO:-foke.rumoapp.site}"
APP=/var/www/foke
DADOS=/var/lib/foke
CONF=/etc/foke.env
PACOTE="$(cd "$(dirname "$0")/.." && pwd)"

passo() { echo; echo "→ $*"; }
parar() { echo; echo "✗ $*" >&2; exit 1; }

[ "$(id -u)" = 0 ] || exec sudo DOMINIO="$DOMINIO" bash "$0" "$@"
[ -f "$PACOTE/dist/index.html" ] && [ -f "$PACOTE/server/index.js" ] || parar "O pacote veio incompleto."
command -v systemctl >/dev/null || parar "Esta máquina não usa systemd."
command -v curl >/dev/null || parar "Falta o curl: apt-get install -y curl"

passo "Procurando o Node (20 ou mais novo)"
NODE=""
for n in "$(command -v node || true)" /usr/bin/node /usr/local/bin/node /root/.nvm/versions/node/*/bin/node /home/*/.nvm/versions/node/*/bin/node; do
  [ -n "$n" ] && [ -x "$n" ] || continue
  v="$("$n" -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
  if [ "$v" -ge 20 ]; then NODE="$(readlink -f "$n")"; break; fi
done
[ -n "$NODE" ] || parar "Não achei o Node 20+. Instale e rode de novo:
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt-get install -y nodejs"
case "$NODE" in
  /root/*|/home/*) # o serviço não enxerga essas pastas: usa uma cópia do binário
    install -D -m 755 "$NODE" /usr/local/lib/foke/node; NODE=/usr/local/lib/foke/node ;;
esac
echo "  $NODE ($("$NODE" -v))"

passo "Usuário, pastas e porta"
id foke >/dev/null 2>&1 || useradd --system --home-dir "$DADOS" --shell /usr/sbin/nologin foke
install -d -m 700 -o foke -g foke "$DADOS"
if [ ! -f "$CONF" ]; then
  PORTA=""
  for p in $(seq 3010 3040); do
    if ! ss -ltnH "sport = :$p" | grep -q .; then PORTA=$p; break; fi
  done
  [ -n "$PORTA" ] || parar "Nenhuma porta livre entre 3010 e 3040."
  printf 'PORT=%s\nHOST=127.0.0.1\n' "$PORTA" > "$CONF"
fi
PORTA="$(sed -n 's/^PORT=//p' "$CONF" | tail -1)"
ONDE="$(sed -n 's/^HOST=//p' "$CONF" | tail -1)"; ONDE="${ONDE:-127.0.0.1}"
echo "  porta $PORTA, dados em $DADOS"

passo "Copiando a versão nova"
rm -rf "$APP.nova"; install -d -m 755 "$APP.nova"
cp -r "$PACOTE/dist" "$PACOTE/server" "$PACOTE/shared" "$PACOTE/package.json" "$PACOTE/deploy" "$APP.nova/"
chown -R root:root "$APP.nova"; chmod -R u=rwX,go=rX "$APP.nova"

cat > /etc/systemd/system/foke.service <<EOF
[Unit]
Description=FOKE
After=network.target

[Service]
User=foke
WorkingDirectory=$APP
ExecStart=$NODE server/index.js
EnvironmentFile=$CONF
Environment=NODE_ENV=production FOKE_DATA=$DADOS
Restart=always
RestartSec=2
UMask=0077
MemoryMax=400M
NoNewPrivileges=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectHome=yes
ProtectSystem=strict
ReadWritePaths=$DADOS

[Install]
WantedBy=multi-user.target
EOF

# cópia diária dos dados, 14 dias. As fotos ficam de fora: elas somem no fim do dia e não podem sobrar no backup.
cat > /etc/systemd/system/foke-backup.service <<EOF
[Unit]
Description=Backup do FOKE

[Service]
Type=oneshot
UMask=0077
ExecStart=/bin/bash $APP/deploy/backup.sh
EOF
cat > /etc/systemd/system/foke-backup.timer <<'EOF'
[Unit]
Description=Backup diário do FOKE

[Timer]
OnCalendar=*-*-* 04:20
Persistent=true

[Install]
WantedBy=timers.target
EOF

ATUALIZANDO=nao
if [ -d "$APP" ]; then
  ATUALIZANDO=sim
  bash "$APP.nova/deploy/backup.sh"
  rm -rf "$APP.anterior"; mv "$APP" "$APP.anterior"
fi
mv "$APP.nova" "$APP"
systemctl daemon-reload
systemctl enable -q foke foke-backup.timer
systemctl restart foke
systemctl start foke-backup.timer

no_ar() { for _ in $(seq 15); do curl -fs -m 3 "http://$ONDE:$PORTA/api/conta" 2>/dev/null | grep -q '"conta"' && return 0; sleep 1; done; return 1; }
if ! no_ar; then
  journalctl -u foke -n 25 --no-pager || true
  if [ "$ATUALIZANDO" = sim ]; then
    rm -rf "$APP"; mv "$APP.anterior" "$APP"; systemctl restart foke
    no_ar && parar "A versão nova não subiu. Voltei para a anterior, que está no ar."
    parar "A versão nova não subiu, e a anterior também não voltou. Veja: journalctl -u foke -n 40 --no-pager"
  fi
  parar "O FOKE não subiu. O motivo está nas linhas acima."
fi
echo "  FOKE respondendo em $ONDE:$PORTA"

passo "Caddy"
BLOCO="$(sed -e "s/foke\.rumoapp\.site/$DOMINIO/" -e "s/127\.0\.0\.1:3010/$ONDE:$PORTA/" "$APP/deploy/foke.caddy")"
if ! systemctl is-active -q caddy; then
  echo "$BLOCO"
  parar "O FOKE está rodando, mas não achei o Caddy como serviço nesta máquina (pode estar no Docker).
  Acrescente o bloco acima no Caddyfile e recarregue. Se o Caddy estiver no Docker, veja 'Caddy no Docker' em $APP/deploy/LEIA.md"
fi
CADDYFILE="$(systemctl show caddy -p ExecStart --value | grep -oE -- '--config[ =][^ ;]+' | head -1 | sed -E 's/--config[ =]//' || true)"
CADDYFILE="${CADDYFILE:-/etc/caddy/Caddyfile}"
[ -f "$CADDYFILE" ] || parar "Não achei o arquivo do Caddy ($CADDYFILE). Acrescente o bloco de $APP/deploy/foke.caddy onde ele estiver."

if grep -rqsF "$DOMINIO" "$CADDYFILE" "$(dirname "$CADDYFILE")"/*.d "$(dirname "$CADDYFILE")"/sites* ; then
  echo "  $DOMINIO já está no Caddy; não mexi."
else
  valido() { # como o usuário do Caddy, para não criar log que ele depois não consiga abrir
    if id caddy >/dev/null 2>&1; then runuser -u caddy -- env HOME=/var/lib/caddy caddy validate --adapter caddyfile --config "$CADDYFILE"
    else caddy validate --adapter caddyfile --config "$CADDYFILE"; fi
  }
  ANTES=nao; valido >/dev/null 2>&1 && ANTES=sim
  COPIA="$CADDYFILE.antes-do-foke-$(date +%Y%m%d-%H%M%S)"
  cp -p "$CADDYFILE" "$COPIA"
  desfazer() { cat "$COPIA" > "$CADDYFILE"; systemctl reload caddy || true; parar "$1 Devolvi o arquivo do Caddy como estava; os outros sites não mudaram."; }
  printf '\n%s\n' "$BLOCO" >> "$CADDYFILE"
  if [ "$ANTES" = sim ] && ! ERRO="$(valido 2>&1)"; then echo "$ERRO" | tail -5; desfazer "O Caddy não aceitou o bloco do FOKE."; fi
  systemctl reload caddy || desfazer "O Caddy não recarregou."
  echo "  bloco acrescentado em $CADDYFILE (cópia de antes: $COPIA)"
fi

passo "Conferindo https://$DOMINIO"
for _ in $(seq 20); do
  if curl -fs -m 5 "https://$DOMINIO/api/conta" 2>/dev/null | grep -q '"conta"'; then echo; echo "✓ Pronto: https://$DOMINIO"; exit 0; fi
  sleep 2
done
echo "! O FOKE está rodando e o Caddy recarregou, mas https://$DOMINIO ainda não respondeu."
echo "  Quase sempre é o DNS ainda se espalhando: o Caddy tenta o certificado de novo sozinho."
echo "  Para ver o motivo: journalctl -u caddy -n 40 --no-pager | grep -i $DOMINIO"
