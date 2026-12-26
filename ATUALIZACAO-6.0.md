# Garagem 44K 6.0 — última atualização de 2026
**26/12/2026 · Brasília.** Base: Spark 5.2, sem reset de jogadores. Todos os valores do banco, bolsa, veículos e recompensas são virtuais, com exceção dos pedidos de benefícios e pistões pelo WhatsApp.

## Checklist do documento de testes
| Solicitação | Entrega |
| --- | --- |
| Evitar a piscada, preservar a posição do menu e não interromper a ficha técnica | Impressão digital por tela, atualizações de fundo coalescidas, menu lateral reaproveitado, rolagem preservada, nenhuma reconstrução de fundo no Admin. O salvamento do catálogo confia na transação confirmada, e não numa leitura posterior potencialmente atrasada. |
| Tela inicial | Paleta azul, identidade 44K, catálogo 200+, contador agregado opcional de contas reais + 105 NPCs, Banco/Bolsa/Ferro-velho/Exposições, três veículos de destaque solicitados. |
| Introdução | Três demonstrações: gesto e cliente, duas margens de risco, novos sistemas com arte automotiva. |
| Tutorial | Dakar Rothmans exclusivo de evento (dispensar), segunda proposta com margem de 100% e +15% favorito, negociação garantida no tutorial, destaque dos menus, compra, Marketplace de demonstração, Concessionária, equipe/contas, ranking, leilão de demonstração, missões e perfil. O tutorial continua em modo visitante; a partida definitiva exige conta. |
| Autenticação | Cadastro tolerante à repetição após falha de inicialização, Google e bônus único de 250 pistões na vinculação. **O provedor Google deve ser habilitado no Firebase Authentication.** |
| Vendas | Sem atalho de eventos na meta; favorito com arte maior; clientes com prazo; busca filtrada por pedido; pop-up do megafone e contato; animação/som de confirmação da venda; preço com pontos, botões de incrementos de R$5/10 mil e campo de chance mantido. |
| Negociação | Dados da transação, abatimento de entrada, margem e valor em dinheiro; opções de financiamento de 1–14 parcelas, entrada mínima configurada, +30 p.p.; compra VIP em lote no mesmo card, valores individuais opcionais, chance pelo total e bônus de 8%. |
| Marketplace | Consulta e compra por todos; anunciar exige Super Concessionária; modal do benefício, botão WhatsApp e R$24,90. |
| Mercado e garagem | Filtros completos por marca, modelo, ano, potência, preços, combustível, segmento e categorias. Seções ordenadas, carregamento progressivo no modo Todos; destaque da categoria visível. Garagem independente com unidades próprias, sem botão de compra. |
| Transporte | Nome novo, persistido no estado Firestore, inspeção/conclusão administrativa; duas unidades por viagem, 15 na fila ativa, de 10 min a 5 h segundo valor. Benefícios adquiridos que excedam a fila ficam em espera de direito, sem perda de unidades. |
| Coleções | Identificação textual de marca com arte, lista de modelos faltantes, recompensas de R$50 mil a R$100 mi e 1–20 fragmentos, veículos de prêmio, medalha por correio, R$100 mil e 500 XP/dia por marca concluída, reavaliação ao surgir novo modelo. Logotipos gráficos oficiais não foram incluídos; identificação por marca. |
| Banco Central | Configuração de financiamento, +30 p.p., até 14 parcelas à cada 12h, inadimplência de clientes/devedor, apreensão de bens e incremento de clientes de risco. IPVA manual de 0,3%/12h (equilíbrio escolhido para não inviabilizar a economia), base maior entre custo e tabela. |
| Seguros | Adesão 250 mil pátio / 90 mil transporte / 125 mil deterioração, 7,5% por 12h, riscos simulados, seguro de deterioração abaixo de 25%: recuperação 5 min e 30% do custo. |
| Ferro-velho | Veículos de mercado até 2015, 10 peças de 5%, pintura de 10% e montagem de 15%, total 75% do valor. Projeto iniciado com custo inicial zero, peças pagas progressivamente. |
| Investigação | Retirada da lateral, botão em classificados NPC, laudo 5–30s, condição, documentação e IPVA; acesso ao negócio. |
| Exposições | Eventos e exposições na mesma janela, ciclo 90 min, evento de 30 min, marca, circuito, local, data BRT, frete de ida/volta pago; janela de inscrição de 15 min e convite de correio com desconto de 50% no frete. Rota expressa limitada à janela disponível, sem sobrepor a cegonha. |
| Gestão da equipe | Incorporada à Concessionária/Funcionários. |
| Ranking | Ranking único, NPCs desde Bronze V, cinco divisões para Bronze/Prata/Ouro/Platina, Diamante e filtros municipal/estadual/nacional/global; ritmo virtual determinístico de ±10% em torno de uma referência de oito vendas/dia (não benchmark empírico). |
| Piloto e perfil | Seis retratos renderizados, edição no avatar, região pública opcional. Imagens de colecionáveis redesenhadas em WebP, contraste. |
| Evolução | Compras, vendas, lucro, veículos liberados/próximos e recursos, pesquisas existentes. |
| Clube | Painel flutuante, agrupamento por categoria, itens virtuais em pistões, pacotes premium e pistões por WhatsApp; VIP R$14,90, CarPass R$19,90, duplo R$34,90, Super Concessionária R$24,90, Super Colecionador R$149,90. Os benefícios continuam com as regras anteriores de validade/entrega. |
| Correio | Nota 6.0 idempotente, evento, convites e avisos de estreia 15/10 dias; presente de estreia resgatável por uma hora após entrar; preservadas exclusividades e presentes prévios de passe. O deploy gera automaticamente uma nota por commit publicado, com os títulos dos commits recentes, e invalida o cache do PWA. A nota é enviada uma vez por publicação ao atualizar o estado da conta. |
| Garagem 3D | Cena em perspectiva com até 10 renders dos carros mais valiosos possuídos, personalização e acesso pelo perfil público. Não são malhas 3D interativas; carros não têm rotação física. |
| Legibilidade e desempenho | Controle de reconstruções de fundo, cache PWA versão 60, imagens compactas, busca/filtros retráteis e carregamento incremental. |

## Operação do Firebase (Spark)
Nenhuma Cloud Function, Blaze ou servidor adicional. Para login Google: Authentication > Sign-in method > Google, adicione o domínio publicado em Authorized domains. Para o contador de contas públicas, publique a revisão de `firestore.rules`: o documento `publicStats/players` só contém o agregado, sem dados pessoais. Sem a regra nova, o jogo continua e o visitante vê 105+ em vez de um total preciso. O contador é atualizado quando um jogador consulta o ranking; não é um número de usuários conectados em tempo real. As regras Spark não conseguem provar todas as regras de economia de um cliente modificado; os controles transacionais e de papéis anteriores foram preservados.

## Verificação
129 testes Node, incluindo regras da temporada, fila, restauração, cálculos, persistência em Firestore simulado, telas e segurança de papéis. Sintaxe de JS verificada. Chromium local indisponível no ambiente; o workflow de homologação do GitHub continua exigindo Chromium e Firebase emuladores, além dos testes Node, antes da publicação no Pages. Nenhum dado de produção foi alterado para testes.

**Ajuste de homologação 6.0.1:** o Chromium detectou a miniatura favorita invisível na largura de 390 px; a arte agora possui dimensão independente do flex. Também foram reforçados o contraste do nome/patrimônio no perfil e o logo no login/tela inicial. O teste mobile continua obrigatório. O primeiro workflow comprovou os testes Node e Firebase em emuladores, mas bloqueou o Pages devido à miniatura.

A segunda homologação confirmou os 129 testes Node, Firebase Authentication/Firestore emulados e as 23 telas nas larguras 1440, 390 e 360 px. Atualizamos a verificação ponta a ponta dos controles de negociação para os novos incrementos em reais, ajuste fino e entrada formatada, substituindo a referência antiga ao botão +16%.
