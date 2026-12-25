# Garagem 44K · Spark 3.8 — edição de Natal

Atualização incremental da versão 3.7. Não reseta contas, inventário, saldo,
compras, rankings, catálogo ou benefícios já concedidos.

## Visual
- Seis novas artes panorâmicas WebP para as principais telas; também aparecem
  para download na biblioteca do estúdio (junto dos seis cenários vazios).
- Coleção pessoal, eventos, campanhas, clube, comunicados e estreia de março:
  enquadramento integral dos modelos, títulos sobre gradientes de contraste,
  layouts adaptáveis e sem recorte automático nos menus.
- Seis novas artes WebP de recompensas. Fragmento é uma peça laranja com
  silhueta de carro. A identidade do perfil existente foi preservada.
- Remoção das ferramentas automáticas e do pincel no painel de imagens.
  Baixar arte original preserva o arquivo completo, ou a célula integral
  da prancha de modelos. URLs sem CORS podem exigir salvar no navegador.
  Envie render PNG/WebP próprio e escolha cenário, ou mantenha a arte original.

## Progressão
- VIP 1, 2 e 3: 10.500 / 21.000 / 31.500 pontos. Aos 350 por dia de
  atividade, VIP 1 pode ser resgatado após 30 viradas creditadas.
  Crédito único quando o jogador volta após meia-noite BRT, não por cada dia
  ausente. Sem Cloud Functions, não há tarefa autônoma com navegador fechado.
- Ativação de 30 dias; VIP expirado não retira veículos comprados. VIPs ativos
  da versão anterior migram para nível 3 até sua data de validade; compra
  normal do passe em pistões ativa nível 1. Concessionária também precisa
  atingir nível do veículo. Os seis VIPs clássicos são divididos em pares.
- VIPs no leilão: início 110%, teto 3000%, incluindo lotes do jogador.
  A casa oferece ocasionalmente veículo VIP, sem obrigar assinatura.
- Fragmentos livres anteriores permanecem. Converta em peças específicas
  de um modelo; cada veículo possui requisito independente. Fragmento 0 é
  válido ao cadastrar. Prêmios podem conceder peças específicas.
- Cada unidade guarda uma das três cores selecionáveis no mercado; lotes NPC
  recebem cor aleatória, e a vitrine do mercado alterna as cores por dia. A visualização padrão das cores é tonalização CSS
  ilustrativa da arte, não repintura 3D isolada da carroceria. O administrador
  pode informar URLs de renders próprios de cada cor para substituí-la.
- Envelhecimento: 1 ponto de condição e 3 de limpeza por dia (pisos de 60 e 35).
  Oficina e estética têm custo e prazo; não se negocia veículo em serviço.
  Equipar tuning por pistões ou por peça de recompensa; cada kit oferece
  potencial de valorização nas novas propostas NPC.
- Missões: 77 páginas; imagens do prêmio, carro em evidência se houver,
  avanço automático quando as trilhas elegíveis da página forem resgatadas.

## Gestão e dados
- Eventos e comunicados podem entregar dinheiro virtual, pistões, XP, peças
  específicas ou livres, tuning, IPVA, Super Venda, megafones, veículos e
  colecionáveis com quantidade. Comunicado pode vincular um evento e
  oferecer presente independente, resgatável uma vez por conta.
- Administrador edita recompensas de eventos ativos e missões diretamente
  nos respectivos cards. Overrides compartilhados no world/current, claim
  persistido no próprio jogador. Não redefine um resgate concluído.
- Authentication + Firestore continuam; regras existentes aceitam os novos
  campos sob as mesmas permissões. Sem Functions, sem Blaze. A economia
  continua sendo simulação no cliente: não é antifraude de servidor.
- Os preços/quantidades concretos e a escala dos níveis são escolhas desta
  edição; ajuste administrativo disponível nas premiações e recursos.
- Sem alterações no canal WhatsApp nem na política de compra de pistões.

## Verificação
Execute `npm test`. Os testes de domínio e do adaptador Firestore em memória
validam a compatibilidade e os novos ciclos. Teste manual autenticado com
a conta real continua recomendado. Não se trata de um teste no Firestore
de produção.
