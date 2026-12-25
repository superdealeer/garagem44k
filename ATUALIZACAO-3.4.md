# Garagem 44K — Spark 3.4
## Atualização de carreira e temporada março 2027

### Compatibilidade
- Mantidos os identificadores dos modelos, contas, coleções do Firestore, Authentication, configuração Firebase e regras existentes. Não é necessário criar outro banco ou habilitar Blaze/Functions.
- Migração incremental em memória/na próxima transação da conta. Os presentes novos são registrados por identificador e não reaparecem após venda; os documentos antigos não são apagados.
- O ID v154 (Revuelto SV) foi reaproveitado para a temporada de março; sete IDs novos completam o catálogo de 165 modelos.
- Os relógios usam horário de Brasília nas datas de lançamento. A entrega acontece na abertura/sincronização da conta: não há execução automática quando todos estão offline.
- A economia simula valores e características; as imagens são renders conceituais, não fotografias oficiais. Os modelos futuros usam os dados preliminares fornecidos pelo dono do projeto.

### Progressão e restrições
- 50 níveis, XP crescente, 12 pesquisas/equipamentos em 3 ramos. A oficina mantém seu nível próprio, e níveis históricos da loja não são rebaixados.
- Leilão no nível 3, Connect no 5, fragmentos no 7, VIP no 8 (assinantes não precisam esperar o nível para o mercado VIP; Super Concessionária desbloqueia Connect).
- Recompensas de trilha e eventos em escala menor, VIP +30% sobre dinheiro/pistões comuns; prêmios incluem crédito virtual, carros, coleção, fragmentos, megafones e bônus.
- As variantes são fichas conceituais bloqueadas, não unidades compráveis. O showroom VIP é uma cena em perspectiva CSS com renders WebP, não um motor WebGL tridimensional.

### Benefícios e pagamentos
A única compra encaminhada ao WhatsApp é a de pistões. O administrador entrega manualmente os pistões; carros normais continuam usando caixa virtual e fragmentos continuam usando fragmentos. Demais benefícios comerciais usam pistões.
- Passe VIP: 6.000 pistões / 30 dias, 100 vendas e compras por dia, showroom, recompensas +30%.
- CarPass: 10.000, veículos disponíveis e futuros lançamentos, +10% XP.
- Duplo: 14.000, os dois benefícios e bônus combinados.
- Super Concessionária: 48.000, +30.000 pistões de boas-vindas, um carro futuro, 7 dias de Le Mans, bônus de XP, lucro positivo dobrado nas vendas NPC (Connect +20% sobre lucro dobrado), anúncio, voltar e vendas ilimitadas; equipe automática opcional, descontos de 50% em pacotes específicos de pistões.
- Super Colecionador: 600.000; cinco unidades de cada modelo, inclusive exclusivos. O valor de patrimônio é a estimativa de tabela do jogo. 
- Benefícios históricos são completados progressivamente ao carregar a conta, sem cobrar novamente.
- Não existem pagamentos automáticos, processamento de cartão nem checkout real.

### Temporada de março
CarPass: 14/02/2027; Passe VIP: 19/02/2027; público: 01/03/2027, às 00h BRT. Membros elegíveis no lançamento recebem uma unidade de cada um dos oito modelos; acúmulo dos dois passes não duplica o presente. O painel administrativo pode conceder antes da data.

### Administração
O painel permite criar, iniciar, encerrar eventos, realizar sorteios e administrar recursos e carros. Na ficha técnica, somente administrador pode abrir edição inline. Enter/“OK” do teclado envia a alteração ao Firestore; perda de foco ou Esc cancela sem gravar. O modo de entrega de teste permanece exclusivo ao administrador. As ofertas entre pessoas reais são feitas por anúncios e reservas independentes, inclusive lotes de até dez carros. Recusar e fechar um anúncio libera a custódia quando os participantes sincronizarem. Resposta de megafone entre pessoas reais é pública; NPCs abrem a negociação.

### Verificação
Execute `npm test`. Os testes de integração em memória não substituem o emulador Firebase; consulte HOMOLOGACAO.md para a homologação completa. O cliente é uma simulação educacional baseada em confiança: regras vinculam UID e funções, mas sem validação de servidor não garantem uma economia resistente a adulterações nem a execução de cronômetros com todos offline.
