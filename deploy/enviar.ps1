# Monta o FOKE neste computador e publica na VPS. Serve para a primeira vez e para cada atualização.
param(
  [string]$Servidor = 'root@200.141.16.192',
  [string]$Dominio = 'foke.rumoapp.site',
  [switch]$SoPacote
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
Set-Location (Join-Path $PSScriptRoot '..')
function Conferir($oque) { if ($LASTEXITCODE -ne 0) { Write-Host "`n$oque" -ForegroundColor Red; exit 1 } }

if (-not $SoPacote) {
  $ip = ($Servidor -split '@')[-1]
  $dns = @(Resolve-DnsName $Dominio -Type A -Server 1.1.1.1 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress } | ForEach-Object { $_.IPAddress })
  if ($dns -notcontains $ip) {
    Write-Host "O endereço $Dominio ainda não aponta para $ip (hoje: $(if ($dns) { $dns -join ', ' } else { 'nada' }))." -ForegroundColor Yellow
    Write-Host 'Na Hostinger: Domínios > rumoapp.site > DNS > registro A, nome "foke". Depois rode este comando de novo.'
    exit 1
  }
}

Write-Host 'Montando...'
if (-not (Test-Path node_modules)) { npm ci --no-audit --no-fund; Conferir 'Não deu para instalar as dependências.' }
npm run build --silent; Conferir 'O FOKE não montou. O erro está acima.'

$pacote = Join-Path $env:TEMP 'foke-envio.tgz'
& "$env:SystemRoot\System32\tar.exe" -czf $pacote dist server shared deploy package.json; Conferir 'Não deu para juntar os arquivos.'
if ($SoPacote) { Write-Host "Pacote: $pacote"; exit 0 }

Write-Host "Enviando para $Servidor (a senha da VPS é pedida duas vezes)..."
scp $pacote "${Servidor}:foke-envio.tgz"; Conferir 'Não consegui enviar. Confira o usuário e a senha da VPS.'
ssh -t $Servidor "rm -rf ~/foke-envio && mkdir ~/foke-envio && tar xzf ~/foke-envio.tgz -C ~/foke-envio && DOMINIO=$Dominio bash ~/foke-envio/deploy/instalar.sh; r=`$?; rm -rf ~/foke-envio ~/foke-envio.tgz; exit `$r"
Conferir 'A instalação parou. O motivo está acima.'
