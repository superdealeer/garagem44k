# Editor de eventos 9.1.3

Acesse Eventos → Login diário, Temporada ou Marcos do Jogo → Gerenciar JSON e status (administrador).
Exporte o publicado ou o rascunho. O arquivo tem envelope `{"schema":"garagem44k.events","version":1,"kind":"daily","entries":[...]}`. Os tipos são daily, season, milestones. Cada etapa tem recompensa no objeto reward. Preserve kind/index/tier (trilhas) ou year/index (marcos) para preservar os resgates. Use a exportação real como base; os arquivos iniciais no repositório estão vazios intencionalmente e não são publicados automaticamente.

Para edição pelo GitHub, substitua o arquivo correspondente em `src/event-data/` pelo JSON exportado/editado e faça o deploy. No editor, use Carregar arquivo do GitHub, confira, importe, marque Completo e lance. Nenhum arquivo do repositório altera jogadores sozinho. Importação valida tipo, duplicidade, modelo e limites. O lançamento substitui todas as etapas do tipo selecionado, não os demais eventos. O status fica em documento privado eventStudio913.

Higienizar é independente da publicação: requer a confirmação HIGIENIZAR. Reinicia resgates e progresso do tipo na próxima operação da conta, sem apagar veículos/dinheiro já recebidos ou fazer escritas em massa. Para metas cumulativas, a base é registrada na primeira operação após o reset; para login, a nova contagem começa com os próximos dias. Ações offline são reconciliadas usando Firebase Spark. A publicação comum não reinicia o progresso.

Publique firestore.rules 9.1.3 antes de utilizar o editor.
