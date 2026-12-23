# FOKE na VPS

Endereço: **https://foke.rumoapp.site** · VPS `200.141.16.192` · atrás do Caddy que já atende o rumoapp.site.

## Primeira vez

1. **DNS.** Na Hostinger: Domínios → rumoapp.site → DNS → adicionar registro tipo **A**, nome **foke**, valor **200.141.16.192**.
2. **Publicar.** No PowerShell, na pasta do projeto:

   ```powershell
   powershell -ExecutionPolicy Bypass -File deploy\enviar.ps1
   ```

   Ele confere o DNS, monta o app, envia e instala. A senha da VPS é pedida duas vezes.
   Se o usuário não for `root`: acrescente `-Servidor usuario@200.141.16.192`.

O FOKE da VPS começa vazio. As salas deste computador não vão junto.

## Atualizar

O mesmo comando. Salas e contas ficam como estão. Se a versão nova não subir, a anterior volta sozinha.

## O que fica na VPS

| O quê | Onde |
| --- | --- |
| App | `/var/www/foke` (a versão anterior em `/var/www/foke.anterior`) |
| Salas, contas e fotos do dia | `/var/lib/foke` |
| Chave dos avisos | `/var/lib/foke/avisos.json`, criada sozinha. Não apague: todos teriam que ativar os avisos de novo |
| Porta | `/etc/foke.env` (a primeira livre a partir da 3010, só dentro da máquina) |
| Serviço | `foke` no systemd, com um usuário só dele; volta sozinho se cair ou a VPS reiniciar |
| Backup | `/var/backups/foke`, todo dia às 04:20 e antes de cada atualização; ficam os 14 últimos, sem as fotos |
| Caddy | um bloco no fim do `Caddyfile`; a cópia de antes fica ao lado, `Caddyfile.antes-do-foke-…` |

## Na VPS, quando precisar

```bash
systemctl status foke                  # está rodando?
journalctl -u foke -n 50 --no-pager    # o que ele disse
```

Voltar um backup:

```bash
ls -lt /var/backups/foke
systemctl stop foke
tar xzf /var/backups/foke/foke-AAAAMMDD-HHMMSS.tgz -C /var/lib/foke
chown -R foke:foke /var/lib/foke && systemctl start foke
```

O backup fica na própria VPS. De vez em quando, traga uma cópia:

```powershell
scp -r root@200.141.16.192:/var/backups/foke .
```

## Caddy no Docker

Se o instalador disser que não achou o Caddy como serviço, ele pode estar num container. O FOKE já fica rodando; falta só o bloco.

1. Veja como os outros sites da máquina estão ligados: `docker ps` e o `reverse_proxy` do Caddyfile do rumoapp.site.
2. Container com `network_mode: host`: use o bloco de `foke.caddy` como está, com a porta de `/etc/foke.env`.
3. Container em rede própria: em `/etc/foke.env`, troque `HOST` pelo endereço do gateway dessa rede
   (`docker network inspect NOME --format '{{(index .IPAM.Config 0).Gateway}}'`), rode `systemctl restart foke` e use esse
   endereço no `reverse_proxy`. Não use `0.0.0.0`: abriria o FOKE sem HTTPS para a internet.
   Nesse caso o FOKE vê todo mundo com o IP do Caddy, e o limite de contas novas (20 por hora) vale para todos juntos.
4. Recarregue: `docker exec CONTAINER caddy reload --config /etc/caddy/Caddyfile`.
