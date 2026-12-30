# Spark 4.3 — Aurora legível e negociação flexível

Atualização incremental da Spark 4.2, preservando catálogo, contas, estoque, economia, coleções, eventos, filtros recolhíveis, Studio e integração Authentication/Firestore. Nenhuma migração destrutiva nem alteração em regras do Firebase.

## Legibilidade
- Tema claro e painéis cinematográficos escuros passam a ter cores semânticas próprias, inclusive campos de formulário, legendas, texto auxiliar, placeholders, valores positivos/negativos e foco de teclado.
- Reparados contrastes herdados em administração (rótulos em português), vendas, mesa de negociação, Connect, fichas, missões, benefícios, avisos e Studio.
- Controles de formulário no celular com tamanho de toque maior e sem zoom por fonte pequena nas entradas de texto.
- Gesto de dispensar/atender ancorado na área imóvel do cartão: captura de ponteiro, distinção horizontal/vertical, atualização por quadro, rotação contida e cancelamento seguro. Botões e teclado continuam disponíveis.

## Negociação e troca
- Cada perfil tem curva contínua de aceitação; o orçamento é referência, não uma parede que derruba a chance subitamente. Ajuste de chance em pontos percentuais usa a mesma função do motor.
- Recusar o carro oferecido aumenta o esforço de caixa do cliente (a pressão adicional equivale a 65% da proporção do crédito no valor de referência); a chance é recalculada e a oferta original só pode ser confirmada automaticamente com as condições originais.
- A proposta é o valor total: com troca, o crédito do usado é abatido uma vez. Bônus de preferência integra o valor devido; Super Venda e bônus Clube são créditos separados do jogo.
- A mesa mostra valor abatido, dinheiro devido, bônus do jogo, recebimento total, lucro em dinheiro (dinheiro recebido menos custo do carro vendido) e margem patrimonial incluindo a entrada. O calote afeta somente a parcela em dinheiro. O usado entra no estoque ou transporte conforme as regras existentes.
- Saldos antigos não são recalculados; as novas negociações usam a nova regra. Conversas salvas sem o novo campo de condição usam a condição anterior.

## Homologação
- 107 testes Node aprovados localmente (incluindo cinco novos testes de negociação).
- Smoke de navegador ampliado com gesto de toque real e contraste dos controles do painel de administração, mantidas as verificações de desktop e mobile. O executável Chromium local estava incompleto; execução de navegador e emuladores deve ocorrer no workflow de homologação do GitHub Pages antes do deploy.
