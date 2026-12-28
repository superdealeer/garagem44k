# Garagem 44K • 7.4.5 — operações responsivas
**28/12/2026 · manutenção técnica, sem anúncio automático aos jogadores**

## O que muda
- Compras, restauração, tuning, negociações e outros comandos interativos não precisam aguardar as consultas independentes do relógio global, sorteio e ranking de exposições. As tarefas globais continuam no login e na sincronização periódica, independentemente da última compra/venda.
- A sincronização cede prioridade quando o jogador aciona um comando. Antes de gravar ou repetir a transação, a tarefa passiva verifica se precisa ser adiada. O próximo ciclo retoma a conciliação.
- Reservas conhecidas são consultadas junto com jogador, papel e mundo; reservas novas são lidas a partir do estado confirmado. Não se confia no cache para liberar custódia ou validar pagamento.
- Botões de operações exibem estado de confirmação no próprio local do clique/toque e são temporariamente desativados contra repetição. Em caso de erro voltam a ficar disponíveis. O recibo idempotente e as validações transacionais continuam ativos.
- A oficina mantém a janela e a imagem abertas; apenas peças, saldo e indicadores são atualizados. O ferro-velho preserva o painel e sua posição, atualizando as ofertas e o projeto, sem reconstruir o mercado atrás dele.
- O catálogo reaproveita planos de campanhas de lançamento enquanto a configuração publicada não muda; o progresso e as recompensas continuam sendo calculados individualmente. Seleção de clássicos, comparação de telas, contadores de missões e cálculo de patrimônio fazem menos trabalho repetido.
- Cache estático/PWA versionado para que o navegador atualize os scripts e estilos desta edição.

## Integridade
Nenhuma aprovação de compra ou entrega é simulada: a confirmação continua dependendo da transação Firestore. Os bloqueios de nível, saldo, estoque, manutenção, papel, limites, custódias e recibos permanecem. A classificação de exposições é conciliada no próximo ciclo com dados de pares; não se decide o resultado sem consultar os participantes. Não há mudança de regras do Firebase, necessidade de Blaze ou modificação de preços/recompensas.

## Homologação
- Testes automatizados: compras e peças com consultas globais travadas, conciliação que cede ao clique, leituras de custódia em paralelo e resultado de exposição sem duplicação.
- O roteiro de navegador com emuladores verifica resposta visual antes da conclusão da compra e, em viewport móvel, instalação de peça mantendo o mesmo modal.
- Microbenchmark local (Node, 390 veículos, cinco campanhas ativas, 100 iterações, 28/12/2026): processamento de campanhas 0,50 → 0,057 ms por chamada; seleção do ferro-velho 0,20 → 0,030 ms por chamada. Mede somente o processamento local, não o tempo de confirmação do Firestore nem o desempenho em um aparelho físico.
