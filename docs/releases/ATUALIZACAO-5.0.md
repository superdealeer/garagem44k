# Garagem 44K — Império 44K • 5.0
Atualização de 26/12/2026; base Spark 4.3.

## Catálogo
- 42 novas edições ilustrativas (32 elétricos de 2026/27, 10 versões de competição e homenagem), com atlas WebP local, lançamento geral 01/01/2027 às 00:00 BRT. IDs emp-* não substituem os 165 IDs anteriores. Os renders são ilustrações geradas, não modelos 3D navegáveis nem fotos oficiais. Preços, especificações incompletas e ano de versões futuras são dados do jogo, não confirmação de lançamento comercial.
- Coleção e tags independentes do canal de obtenção. Filtros combinados categoria + segunda categoria + coleção. Administração aceita tags separadas por vírgulas.
- Noticiário horário com 5 min de antecedência, preço determinístico a cada 10 min e indicador relativo ao preço-base. Rótulo Marketplace substitui Connect; identificador interno chat permanece para compatibilidade.

## Operação e economia virtual
- Gesto com captura em superfície fixa, limiar reduzido e confirmação por movimento/velocidade; barra lateral rolável, novos menus flutuantes, limites recolhíveis.
- 20 compras e 20 vendas por ciclo de oito horas, VIP 25; recuperação por 15 pistões/unidade. Propostas expiram após 12 a 20 minutos, mensagens de anúncio após 15 minutos. Campanha com leads dependentes da faixa de preço e do valor pedido.
- Frete proporcional e fila de duas unidades, taxa do leilão e licenciamento de luxo/importados/exóticos. Limpeza, manutenção e tuning escalados. Pedidos VIP por cinco modelos de estoque, preço individual e total.
- IPVA virtual de 30% a cada 12 horas sobre maior de preço-base ou custo de aquisição, até 60 ciclos pendentes por reconciliação; custos, juros e dívidas separados. Essa alíquota foi explicitamente solicitada e é propositalmente severa; não corresponde a IPVA real.
- Banco: nível 3 financiamento de clientes; entrada 20–40%, seis parcelas a cada 12h e três atrasos provocam apreensão; nível 5 crédito da loja limitado pelo pátio/reputação, 12% em seis parcelas; nível 20 bolsa fictícia com seis empresas e presente fundador; nível 30 IPO até 49%, patrimônio líquido R$ 10 mi e reputação 70, meta semanal, até 3 filiais e automação básica.
- Coleção: uma unidade exposta de cada modelo, não pode ser vendida enquanto exposta. Recompensa por marca completa, piloto com personalização simples, especialidades por categoria, reputação, troféus.
- Ferro-velho com quatro ofertas a cada quatro horas, compra de peças e restauração com prazo. Investigação de anúncios NPC com histórico documental determinístico; irregularidades bloqueiam compra e descontos conhecidos afetam proposta.
- Seguro de pátio e transporte, garantia estendida, funcionários com pausa e margem mínima por grupo. Insolvência permite reiniciar após confirmação; medalha Invencível.

## Eventos e missões
- Exposições a cada hora, limite de três em cinco horas, inscrição 100 pistões + frete, corte 15 minutos antes, duração 15 minutos, retorno da cegonha, premiação por correio após 30 minutos do início. Ranking usa pontuação de rivais fictícios e registros disponíveis no leaderboard (até 200 contas). Não é torneio competitivo com autoridade de servidor.
- Carreira, evento a cada 4 horas, temporada com parcelas de recompensa via correio, eventos administrativos futuros até 7 dias e encerrados recentes. Missões com coleta em lote e recompensas moderadas.
- Os cronômetros são reconciliados quando um jogador conectado sincroniza; sem Cloud Functions não existe processo executando permanentemente quando todos estão offline. Regras Firestore originais de acesso preservadas, economia ainda cliente-confiável. Não utilizar como economia competitiva com dinheiro real. As novas informações são armazenadas em state.empire e campos adicionais opcionais.
- Para novos eventos/veículos/categorias continue usando Administração e Studio 44K. Os pagamentos reais continuam unicamente para pistões via WhatsApp previamente autorizado.

## Homologação
- npm test: 115 cenários, incluindo oito novos testes do Império. GitHub Actions valida Firebase em emulador e Chromium antes do Pages.
- Não há levantamento mundial exaustivo dos elétricos 2026/27; é uma seleção de 32 novos modelos além dos anteriores. Para muitos modelos futuros a ficha segue como ilustrativa/com campos ainda não catalogados.

### Ajuste de homologação
- Sincronização não interrompe cliques e gestos; cada transação bem-sucedida atualiza o relógio local, e a ação do jogador aguarda uma sincronização em andamento.
- A negociação mostra caixa, margem patrimonial e entrada de financiamento coerentes; ajustes de chance consideram o financiamento.
- Lote VIP permite ajustar individualmente e pelo total. Pausa de analista e assessor também desativa seus bônus, e as regras de equipe incluem modelos específicos.
- Histórico documental de veículos negociados fica no estoque e influencia as próximas ofertas do NPC. Ações de venda ficam desabilitadas durante coleção e exposição.
