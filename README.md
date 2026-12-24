# FOKE

Salas de até 10 pessoas. Cada uma escolhe 3 atividades, que valem para todos os dias, e cuida da própria sequência. Com 5 pessoas ou mais, se todas fizerem pelo menos uma no dia, cada uma ganha moedas a mais.

React + Vite na tela e um servidor Node sem dependências. Os dados ficam em arquivos JSON na pasta `data` (ou em `FOKE_DATA`).

```
npm install
npm run dev      # http://localhost:5173
npm run build && npm start
npm test         # regras do servidor
node scripts/simular-salas.mjs   # salas de mentira com 3 a 10 pessoas, em http://localhost:5174/entrar
```

Para publicar na VPS: [deploy/LEIA.md](deploy/LEIA.md).
