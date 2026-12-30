# Garagem 44K — manual técnico do proprietário
## Comece aqui
O jogo é HTML/CSS/JS ES Modules servido pelo GitHub Pages. O Firebase Authentication autentica; Firestore Spark guarda a matriz, filiais, mundo, permissões e auditoria. Não há servidor Node em produção, Cloud Functions ou plano Blaze. Não copie tokens de serviço nem altere roles no navegador. Os campos de save são versionados e os identificadores de veículos são permanentes.

## Onde editar
| Objetivo | Arquivo / pasta | Procedimento |
|---|---|---|
| Veículos, fichas, imagens, preços | src/catalog-data/vehicles-01.json … vehicles-08.json | Encontre pelo ID, edite o registro; variantes referenciam o principal. Não renomeie IDs. |
| Exportar/importar catálogo completo | scripts/catalog754.mjs | npm run catalog:export / npm run catalog:import; confira o CLI e npm run catalog:check antes do commit. |
| Paleta, layout, HUD, navegação | styles.css, deck-741.css, src/presentation/hud.js, rail.js, src/telemetry756.js | Regras Black Edition ficam no bloco final; tradicional permanece separado pelo atributo data-edition756. |
| Telas e ações | src/views.js, src/deal-ui.js, src/vehicle-cards.js, src/app.js | Views apresentam dados; app liga ações aos comandos. Não altere IDs data-action/data-id sem ajustar handlers e testes. |
| Economia, mercado e canais | src/engine.js, src/season.js, src/economy754.js, src/market-schedule.js, src/carpass753.js | Ajuste constantes e regras, não invente novos preços de mercado em CSS/UI. |
| XP, pesquisas, cotas e carreira | src/progression.js, src/quota743.js, src/career72.js, src/official-2026.js | Alterações de progressão exigem testes de níveis e compatibilidade de saves. |
| Filiais, transporte e garagem | src/branches750.js, src/transport.js, src/garage-evolution.js | A matriz controla a rede; cada filial mantém os próprios exemplares e transações. |
| Eventos, campanhas, CarPass | src/admin-events.js, src/launches.js, src/campaign-ui.js, src/carpass753.js | Configuração preferencial via Administração; veja o catálogo e o calendário. |
| Offline | src/systems/offline.js, src/presentation/offline-dialog.js | Constantes XP/refundos; cursor e recibo ficam no save da matriz. |
| Notificações | src/notifications756.js, src/systems/device-notifications.js, sw.js | Preferências locais por conta. Permissão do navegador, notificação real pelo service worker. |
| Persistência e segurança | src/storage.js, firestore.rules, firebase.json | Transações existentes, recibos, roles/{uid}. Evite alteração direta do save. |
| Administração | src/beta-ui.js, src/admin-showroom754.js, studio.html | Gestão por UID, seletor de modelos, catálogo, eventos, tema, auditoria. |
| Tutorial | src/app.js, src/views.js e testes/browser-smoke.py | Academia usa dados de treinamento e não cria recursos reais. |
| Publicação | .github/workflows/ | Actions testa catálogo, motor, emuladores e navegador antes de homologar. |

### Exemplo: alterar preço e potência de um carro
1. Abra GitHub → Code → src/catalog-data. Pesquise pelo ID ou marca/modelo.
2. Edite somente o valor do campo de preço existente e os dados técnicos confirmados; mantenha o identificador, coleção, segmento, canal e campos de acesso.
3. Execute npm run catalog:check e npm test. Não edite simultaneamente um override administrativo do mesmo modelo sem entender a precedência.
4. Abra uma PR; aguarde os checks. Nunca substitua a pasta por um JSON de outro formato.

### Alterar tema sem perder saves
Administração → Black Edition → Prévia administrativa, Liberar para todos ou Restaurar tradicional. O novo lançamento usa edition757; uma liberação pública de 7.5.6 não habilita automaticamente a nova versão. Roles continuam em roles/{uid}. A restauração troca a apresentação, não desfaz transações nem recompensas já recebidas.

### Recompensa offline
25 XP por bloco completo de 30 minutos. Após 12 horas, 25% da diferença efetiva de custo de reparo causada por deterioração durante a ausência e 10% do IPVA novo (não dívida anterior), calculados para os perfis e creditados em cada caixa; XP só na matriz. O retorno mostra recibo, não botão que permita cobrar duas vezes. Sem retroatividade da migração. A hora vem da aplicação e as transações são serializadas pelo Firestore; Spark sem backend confiável não protege contra cliente adulterado.

### Notificações
Abra Notificações → Permitir notificações do dispositivo. Os alertas de entrega, cotas, lançamentos, eventos, correio e missões podem ser desativados por categoria. O service worker apresenta notificações no sistema operacional enquanto o cliente está executando (inclusive aba em segundo plano se o navegador não suspender o processo). O horário previsto de entrega pode gerar aviso em segundo plano sem antecipar a transação de chegada. No iOS, requer PWA instalada e navegador suportado. Para receber com o navegador totalmente encerrado é indispensável um serviço confiável de envio Web Push com chaves privadas fora do repositório; ele não está incluído nesta versão Spark.

## Desenvolvimento seguro
```sh
npm run catalog:check
npm test
npm run test:firebase
npm start
# Em outro terminal, com Playwright e Chromium instalados:
python tests/browser-smoke.py
```
Trabalhe em branch, não diretamente no main. Faça commits pequenos. Consulte os logs de Actions. Não coloque chaves privadas em src/firebase-config.js. Guarde uma referência Git antes de mudar regras ou formato do save. Use somente o projeto demo-garagem44k em emuladores. A UI pode usar feedback imediato, mas compras, vendas, entregas, prêmios e administração só confirmam após a transação: não se deve exibir saldo fictício nem salvar operações financeiras em lote sem idempotência.

## Estrutura dos departamentos (7.6.3)
A implementação passou para `src/systems/events/`, `workshop/`, `bank/`, `detran/`, `staff/`, `transport/`, `auctions/`, `salvage/`, `sales/` e `progression/`. Arquivos de mesmo nome na raiz de `src/` são reexportações; **edite o arquivo dentro da pasta**. Consulte `src/systems/registry.js` para o mapeamento de comandos e `scheduler.js` para a frequência de manutenção. No jogo, Administração → Manutenção individual de departamentos. Desativar o módulo bloqueia novas ações, não elimina exemplares ou compromissos pendentes. Não altere o campo protegido system70 manualmente pelo console do navegador.

Para configurar metas da comunidade: Eventos → Marcos do Jogo → Configurar etapa. Selecione ano, etapa 1–24, condição, escopo e meta, contribuição mínima e prêmio. Em um marco de prêmio para todos, confirme a meta atingida pelo botão administrativo. A lista de condições comuns também está disponível no editor de eventos; filtros adicionais são combinados por AND, e o valor de preço é o valor-base do catálogo. Os novos contadores só começam a registrar operações depois da atualização.
