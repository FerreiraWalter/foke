#!/usr/bin/env bash
# Guarda salas e contas em /var/backups/foke, os 14 arquivos mais novos. Fotos não entram.
set -euo pipefail
umask 077
DADOS=/var/lib/foke
DESTINO=/var/backups/foke
[ -f "$DADOS/salas.json" ] || [ -f "$DADOS/contas.json" ] || exit 0
mkdir -p "$DESTINO"
tar czf "$DESTINO/.novo.tgz" -C "$DADOS" --exclude='./provas' --exclude='*.tmp' .
mv "$DESTINO/.novo.tgz" "$DESTINO/foke-$(date +%Y%m%d-%H%M%S).tgz"
ls -1t "$DESTINO"/foke-*.tgz | tail -n +15 | xargs -r rm -f
