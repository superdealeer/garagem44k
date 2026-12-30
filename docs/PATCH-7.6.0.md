# Garagem 44K 7.6.0 — cockpit comercial

## Publicação
O antigo formulário **Administração → Publicação e manutenção** passa a ser o único controle de disponibilidade. Escolha Em manutenção ou Aberto para todos e, no mesmo formulário, Cockpit ou Tradicional. O estado anterior permanece até a confirmação do administrador; a última decisão registra a versão. A gravação do status público, do mundo e da auditoria é atômica. As flags de visual 7.5.6/7.5.7 continuam legíveis para compatibilidade, sem separar administradores e jogadores no cockpit. As regras existentes do Firestore continuam protegendo contas e comandos. O modo tradicional não reverte a economia ou dados.
 
## Negociação
- `src/negotiation.js`: curva única, pontuação por preferência (modelo raiz/cor ou marca), ano, potência, condição, relação preço/tabela, financiamento e garantia. Requisitos mínimos continuam obrigatórios. Probabilidade de 1% é possível; valores inviáveis podem ter 0%. A chance se refere à contraproposta, enquanto aceitar os termos vigentes é garantido.
- `src/sales752.js`: simula o exemplar com margem de 10% sobre aquisição (inclui licença e frete), e mostra motivos da adequação. Não promete venda nem que o preço futuro será igual.
- `src/engine.js`: contraproposta preserva condições de financiamento/garantia. Lucro projetado inclui juros e parcelas futuras, separado da entrada imediata e de lucro já recebido. Há risco de atraso, calote e retorno de garantia. 
- `src/deal-ui.js`, `src/app.js` e `src/presentation/cockpit758.css`: mesa comercial dentro do palco, seleção de estoque, ajuste de proposta e chance, retorno à fila sem abrir modal. A edição não sofre rerender periódico de snapshots; os comandos seguem persistência transacional.

## Fabricantes
- `src/contracts71.js`: novos contratos por nicho de carroceria/desempenho; 5%, 10%, 15%; metas 15/25/40 compras nos nichos comuns, com vendas e coleção nos níveis seguintes; veículos de milhões mantêm metas menores. O desconto legado permanece até a opção pela exclusividade.
- Ao atingir nível 3 em um nicho, a exclusividade voluntária cancela os acordos e bônus de outras marcas, concede 18% em todas as linhas elegíveis. O catálogo e as restrições de evento continuam preservados.
- A fabricante opera uma frota independente, gratuita de até 5 carros, viagem 25% mais curta; as demais mantêm 2 vagas e a fila global de 15. Carros já em transporte permanecem entregáveis mesmo após saída.
- A participação é calculada sobre as últimas 30 compras e vendas da concessionária, com início das advertências após 10 operações e intervalo mínimo de 5. Meta de 51%; abaixo disso há aviso, sem multas ou cancelamento automático não solicitados. Ao sair, a própria marca volta aos benefícios de nicho anteriores; outras não retornam automaticamente.
- Clientes encaminhados pela fabricante entram na fila com preferência de marca, bônus de pagamento de 4%, aumento de chance e perfis de revendedor. São clientes NPC reais do mesmo motor, sem gerar operações gratuitas.

## Testes e operação
`npm run catalog:check`, `npm test`, `npm run test:firebase`; smoke Chromium e Firebase autenticado no workflow de homologação. O teste de navegador verifica primeiro o rollback tradicional, depois a publicação única e o cockpit sob as roles admin e jogador normal. Não usa a base de produção.
 
A PWA solicita permissão para notificações reais do dispositivo quando compatível. Com hosting estático e Firebase Spark, não há servidor de push permanente; a página precisa estar ativa para detectar novos acontecimentos. Não confundir com push após fechar completamente a aplicação.
