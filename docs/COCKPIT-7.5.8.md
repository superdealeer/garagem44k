# 7.5.8 — Cockpit de operações
A edição visual mantém o jogo tradicional e a política de acesso `edition757` (prévia administrativa por padrão, publicação explicitamente autorizada, opção Tradicional).
## Superfícies
- `src/presentation/cockpit758.js`: mapa de módulos, barra contextual e hubs. Adicione atalhos somente para rotas e abas existentes.
- `src/presentation/cockpit758.css`: geometria do viewport, HUD, palco, rail, dock, drawer, arte e responsividade. Não altere os estilos tradicionais para mudar somente o cockpit.
- `src/presentation/icons758.js`: ícones vetoriais originais.
- `src/deal-ui.js`: mesa de negociação Black Edition, sem alterar as funções de preço, risco, estoque ou chance.
- `src/views.js`: showroom e catálogo em vistas alternativas; filtros, compras, ficha e ações do exemplar continuam no mesmo motor.
- `src/app.js`: seleção de atividade e vista, modo foco, telemetria. Estados de navegação somente em memória.
- `src/presentation/rail.js`: dados reais da sessão, sem inventar medições de componentes.
## Homologação
`npm run catalog:check`, `npm test`, `npm run test:firebase` e `tests/browser-smoke.py` no CI. O smoke captura o cockpit de mercado e vendas em 1440, 390, 360 e 320 px e verifica estabilidade do DOM, doca no viewport, menus, ausência de catálogo duplicado e overflow horizontal.
## Rollback
No painel administrativo, retorne à edição Tradicional. A branch `backup/7.5.7-before-cockpit-758` preserva o código antes da alteração.
## Limites
Sem alterações em dados, regras do Firestore, preço, XP, eventos, permissões ou transações. A nova interface não promete reduzir latência de rede: as operações continuam passando pelas garantias de consistência existentes. A visualização depende das artes que já estão cadastradas no catálogo.
