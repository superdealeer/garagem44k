# Catálogo Garagem 44K

Fonte canônica dos modelos e variantes distribuídos em oito arquivos JSON. Cada linha contém um veículo completo: procure por `id`, marca ou modelo no GitHub, edite o objeto e salve. Não renumere IDs: eles vinculam estoques, eventos, recompensas e imagens. Os campos especiais (datas, categoria, variantes, tuning e referência ao atlas) devem ser preservados.

## Edição em massa
No repositório, com Node 22 ou superior:

    npm run catalog:export
    npm run catalog:import -- veiculos-completo.json
    npm run catalog:check
    npm test

O primeiro comando gera `veiculos-completo.json`, que pode ser compartilhado para preencher preços, especificações e outros campos. O segundo distribui os registros entre os oito arquivos sem apagar IDs; novos modelos vão para o último arquivo. O catálogo é carregado diretamente a partir dos JSONs em produção. O Firestore continua sobrescrevendo os valores quando existe uma configuração feita no painel administrativo; para aplicar o valor de origem, remova a respectiva sobrescrita.

Não armazene senhas, dados pessoais ou chaves privadas nestes arquivos.

## Fichas auditadas (7.5.5)
`verifiedSpecs755` contém fontes, mercado/versão, campos efetivamente confirmados e potência convertida quando comprovada. Campos vazios não devem ser preenchidos com estimativas. `power`, `price` e `levelRequired` são parâmetros do motor do jogo; a ficha exibe a potência documentada separadamente. Carroceria/segmento descreve a configuração, coleção agrupa famílias e a categoria controla o canal de aquisição. As variantes de pintura herdam ficha, preço e nível da base, mas mantêm ID, arte, cor e data de lançamento.
