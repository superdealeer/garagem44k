# Garagem 44K — 7.0 (homologação fechada)
O patch usa os saves atuais, sem reset e sem anúncio público durante a homologação.
- Estado do servidor: somente administradores, comando de reabertura e bloqueio transacional no Firestore. Publique as regras conforme MANUTENCAO-7.0.md.
- Império 44K: contratos semanais optativos, três estratégias, franquias de capacidade, carteira de clientes recorrentes, parcerias por volume vendido, concursos de conservação baseados em preparação e não em sorteio.
- Achados de galpão: investigação semanal de 15 minutos, carcaça com 20% de desconto, integração com o restauro de seis fases.
- Clubes: criação, adesão, saída e registro colaborativo de vendas em documentos Firestore; até 25 membros. O placar contabiliza vendas após entrar ou registrar a primeira contribuição de uma nova semana. A meta coletiva é um objetivo social, sem pagamento automático.
- Tuning: suspensão, freios e acabamento desbloqueados nos níveis 10, 15 e 20, respectivamente. Bônus máximo de avaliação de 20%, em vez de 10%.
- Histórico: identificador do exemplar e registro limitado de entrada, transferências entre contas e operações de oficina desde esta versão. Dados históricos anteriores não são inventados.
- Marketplace: validação de privacidade antes de oferecer a outra conta; leilões continuam com regras próprias.
- Os sistemas de notícias, eventos, leilões, correio, exposições, finanças, equipe e veículos são preservados.
- Sem Cloud Functions: cronômetros, resultados e entrega são reconciliados pelo cliente autenticado quando conectado. Sem execução quando todos estão offline.
- Limites: clubes nesta versão não têm chat coletivo, papéis adicionais ou premiação/rede de filiais cooperativa. O modo de manutenção não substitui as regras publicadas no servidor. Antes de abrir ao público, rode testes com contas distintas, valide o saldo, resgates, permissões e telas em dispositivos reais.
