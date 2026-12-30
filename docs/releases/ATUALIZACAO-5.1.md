# Garagem 44K 5.1 — Estréias, Eventos e aplicativo web

## Administração
- Em Administração → Veículos, pesquise marca, modelo, ano ou ID; filtre categoria e estado (lançado, futuro ou oculto).
- Gerenciar modelo reúne preço-base, preço de lançamento, identificação, ficha técnica, variantes e calendário. A gravação é confirmada por nova leitura do Firestore antes de finalizar a operação. O Studio também usa leitura do servidor.
- O preço de lançamento tem vigência até 15 dias após a data de estreia, inclusive para os modelos de catálogo preexistentes que receberam um valor novo. Após isso o preço-base sofre a oscilação normal do mercado.

## Eventos
- No campo Coleção / acesso escolha **Exclusivo de eventos**. O carro pode aparecer no mercado e na aba exclusiva, mas não pode ser adquirido por compra, leilão, pacote ou negociação. Para preservar a propriedade, também não pode ser revendido; o proprietário pode cuidar, tunar e exibir a unidade normalmente. A categoria respeita a visibilidade do modelo.
- Em Administração → Eventos, escolha o objetivo principal e a data (horário de Brasília), selecione o prêmio final e pressione **Adicionar etapa** para incluir até oito objetivos, cumulativos dentro do período. Exemplo: 10, 25 e 50 vendas + meta final de 50 vendas. É possível combinar vendas, compras, faturamento e outros indicadores.
- Cada etapa e o prêmio final são entregues automaticamente na transação que confirma a conclusão. A meta final exige todas as etapas. Um modelo exclusivo fica reservado a um único evento, uma unidade por jogador; depois do prazo não há novas entregas. Eventos automáticos já iniciados têm metas/prêmios fixos para evitar alterações injustas ou duplicação. Encerrar antes do fim impede novas conquistas; entregas já enfileiradas pela cegonha continuam válidas. Eventos antigos continuam no modo de resgate manual.
- As entregas são reconciliadas ao jogar/sincronizar; não há execução de funções em segundo plano enquanto o jogador está desconectado.

## Interface e PWA
- Coletar tudo executa uma operação idempotente, aguarda a sincronização em andamento, evita toque duplo e informa apenas a quantidade coletada. Processa somente etapas elegíveis.
- Cadastro de modelos recolhível, eventos com renderização sob demanda e proteção contra redesenho durante edição e gestos.
- Instalação pelo navegador: no menu lateral, Instalar aplicativo. Chrome/Edge/Android: usar o diálogo de instalação ou o menu do navegador. Safari/iOS: Compartilhar → Adicionar à Tela de Início. O modo instalado mantém a mesma conta e exige conexão para jogar.
- Manifesto, ícones e service worker cacheiam somente o conteúdo estático; Auth/Firestore e dados pessoais não entram no cache.
- Nenhuma Cloud Function, Storage ou cobrança Blaze foi adicionada. Como o motor Spark ainda executa no cliente, as regras de exclusividade valem para o jogo legítimo; não constituem defesa completa contra adulteração do próprio save por um cliente modificado.

## Homologação
- 120 testes Node, incluindo 117 anteriores e três novos testes. O workflow de publicação também testa as novas operações no Firebase emulado e o toque em Coletar tudo.
- As contas e os IDs de veículos existentes são preservados. O deploy depende da aprovação da homologação automática.
