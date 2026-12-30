# 7.6.1 — Operação, oficina e fluidez

## Regras
- Oficina independente: `src/workshop761.js` contém três estágios cumulativos de 33,3/66,66/99,99%, 3% do valor-base por estágio novo e dois minutos por etapa. As peças universais dão 20% de redução: uma por estágio contratado. Pintura: 5% do valor original pago, três minutos. Serviços próprios entram no custo do exemplar e o reservam até o prazo. Vendas com preparação ofertada geram ordem de retirada do cliente; a concessionária paga apenas quando a venda é aceita.
- Cotas: `src/quota743.js` — 480 segundos base, -0,2% por nível acima de 1, -5% por tier VIP ativo (multiplicativos), e o multiplicador existente das filiais apenas nas operações presenciais. Ferro-velho: 5 compras/5 vendas, independentes. Revenda direta de restaurados: 92% da avaliação; ainda é possível negociar normalmente no pátio. Metas diárias dos canais: leilão 3/3, marketplace 5/5, ferro-velho 2/2, +25 XP por meta.
- Especialização: `src/career72.js` — foco +4 pp (+6 em filial), pesquisas +2 pp por nível, experiência no mesmo modelo +2/+4/+6 pp após 3/10/25 vendas. Variantes de cor compartilham experiência. O patrimônio e o ranking online continuam independentes dos títulos comerciais.
- Layout: `src/presentation/cockpit758.css`, `styles.css`, `src/workshop761-ui.js` e `src/operations761-ui.js`. Card da negociação ocupa a largura do palco e dock mobile apresenta cinco destinos diretos; outros módulos continuam disponíveis no menu lateral. Banco conserva apenas IPO, a gestão de filiais fica na concessionária.
- Compatibilidade: não altera IDs do catálogo, roles, regras Firestore nem exige Blaze. Serviços e metas são campos opcionais do save. O tema tradicional compartilha as novas regras de oficina.

## Onde editar
Consulte os arquivos acima para ajustar percentuais, tempos, metas e estilos. Rode `npm run catalog:check`, `npm test`, `npm run test:firebase` e os dois testes Chromium. Não modifique o arquivo de catálogo gerado para mudar o balanceamento da oficina.
