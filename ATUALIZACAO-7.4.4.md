# Garagem 44K — 7.4.4
Patch discreto de acabamento e administração. O anúncio público anterior permanece.

## Central de vendas
- Cotas de compras/vendas em um botão azul com duas colunas, texto branco, relógios MM:SS e formulário de liberação retrátil. A recarga continua independente, 1 vaga a cada cinco minutos, inclusive offline. O contador na tela muda sem recarregar a página.
- Metas cumulativas de vendas: 50, 100, 200, 400 etc. Cada marco entrega um exemplar CarPass liberado por cegonha; não exige assinatura. A primeira sincronização de contas existentes contempla os marcos já atingidos, sem duplicar nas sincronizações seguintes.
- O prêmio padrão alterna entre os modelos CarPass disponíveis, em ordem de preço; o administrador pode escolher um modelo específico. Se não houver modelo disponível a meta fica pendente e será liquidada na sincronização quando houver.
- Para configurar globalmente: **Vendas → Editar meta e prêmio** ou **Administração → Contas e permissões → Meta de vendas · CarPass**. A nova meta inicial não pode repetir marcos: depois da primeira concluída, o próximo marco é o maior entre a meta configurada e o dobro da última concluída.

## Showroom no Pátio
- Ao tocar em um exemplar, o deck abre inclusive se não houver variantes. Abaixo do deck, gestão do exemplar: Anunciar no Marketplace, Leiloar veículo, Proteger/Liberar da equipe, Expor/Retirar da coleção, Tuning e Pintura.
- As ações permanecem vinculadas à unidade que o jogador possui, nunca à variante que estiver comparando. O cadeado aparece no card e na gestão. A equipe não vende carros protegidos (inclusive venda pela filial); manutenção e estética permanecem disponíveis. Restrições de categorias e exemplares em serviço/exposição permanecem.
- A proteção e a exposição atualizam o showroom sem fechar o deck.

## Eventos
- **Eventos → Gerenciar eventos → Editar → Publicação do evento**. Agendar com data/hora de Brasília, salvar como rascunho (não inicia) ou manter rotação automática original. O fim é calculado por início + duração em horas; exemplo 168 horas = 7 dias.
- Um agendamento de evento automático substitui a rodada automática por uma janela única compartilhada. Le Mans mantém a elegibilidade original do Clube. Etapas já premiadas e condições já resgatadas são preservadas; metas ainda pendentes ganham novo marco de início. Nenhum prêmio já entregue é retirado.
- Eventos próprios também calculam o fim pela duração. O início de eventos próprios já ativos permanece bloqueado para preservar o progresso; eventos futuros podem ser reagendados.
- A data de catálogo não é alterada. Editar o calendário não revoga prêmios anteriores.

## Homologação
- Testes de motor e adaptador Spark, incluindo as duas sessões, recompensa por marco, proteção, agendamento e rascunho.
- Smoke Chromium: tela responsiva, colunas das cotas, edição de datas, filtros e gestão do exemplar abaixo do deck.
- Regras Firestore incluem a nova configuração global entre os campos exclusivos de administradores. O deploy do Pages não publica regras no Firebase; para aplicar o bloqueio também a pedidos diretos de GMs, publique o arquivo firestore.rules no projeto Firebase.
