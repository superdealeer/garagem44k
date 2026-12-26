# Garagem 44K 5.2 — Operações responsivas e cache

## O bloqueio de operações
- A sincronização automática não ocupa mais a fila das ações do jogador. Compras, vendas, negociações, anúncios, favoritos e recompensas continuam entrando na fila transacional mesmo durante uma sincronização de fundo.
- Cliques repetidos na mesma operação enquanto ela aguarda confirmação são agrupados; ações distintas são processadas em ordem. Os campos dos formulários são capturados no momento do toque. O gesto de cliente não é bloqueado por sincronização.
- Consultas secundárias de sorteio, ranking e exposições têm tempo de espera limitado, sem bloquear indefinidamente a jogabilidade. Consultas ao ranking são compartilhadas e cacheadas por 20 segundos (sorteio e administração solicitam dados frescos).
- Transações têm limite de 18 segundos para resposta, três tentativas do SDK dentro desse limite e bloqueio de callbacks tardios antes de enviar gravações. Se uma resposta for incerta, confira o resultado; repetir a mesma ação usa o identificador anterior por até dez minutos na mesma aba. Não há reenvio automático de compras.
- Recibos recentes são mantidos na própria conta, na mesma transação que modifica os recursos. Revisões monotônicas impedem que uma resposta antiga restaure saldo ou estoque ultrapassado.
- Falhas de sincronização de fundo aplicam espera crescente, até um minuto, e retomam ao reconectar. Não há aviso de sincronização bem-sucedida toda vez.
- A reposição de lotes NPC é limitada, evitando laços indefinidos caso a categoria fique sem veículos elegíveis.

## Cache e tela
- Service worker 5.2: navegação tenta obter a página mais recente, cache de código e imagens separado, sem esperar gravar a imagem inteira em disco antes de exibi-la, limpeza de caches de versões antigas e limite aproximado de 144 arquivos de arte.
- Cache não guarda respostas da Authentication, Firestore nem dados pessoais do jogo. Não altera a exigência de conexão para jogar.
- Menos reconstruções duplicadas após snapshots, preservação do gesto em curso, hash do catálogo reaproveitado para snapshots imutáveis e agrupamento de variantes em uma passagem.
- O banco de dados continua o mesmo, sem Functions, Blaze ou migração manual.

## Homologação
- 125 testes Node, incluindo cinco novos testes de fila, timeout, revisão e recibos.
- Testes de Firestore real em emulador e navegador incluem uma sincronização de fundo artificialmente suspensa durante compra e coleta de recompensas por toque, além de teste do cache PWA.
- A rede do jogador ainda pode atrasar a confirmação; a interface não promete transações offline. Em caso de resposta incerta, o recibo evita duplicação em tentativas iguais dentro da janela indicada.
