# 8.0.3 · Armazenamento modular (Firebase Spark)

## Ativação controlada — sem Blaze

Antes de ativar, atualize a página publicada e publique **firestore.rules e firestore.indexes.json** no mesmo projeto Firebase de produção, por meio do Firebase CLI autenticado:

```sh
firebase deploy --only firestore:rules,firestore:indexes --project garagem44k
```

Confirme o ID do projeto no Console antes de executar. A publicação no GitHub Pages não instala regras/índices. No jogo, Administração → Desempenho da sessão → Armazenamento modular, selecione **Piloto** (UID da sua conta), aplique e reconecte. Após testar login em dois dispositivos, venda, oficina, logística e Bolsa/Loteria, escolha **Habilitar para todos**. A ativação é auditada. O modo Pausar bloqueia apenas novas migrações, sem reverter contas já migradas.

As contas mantêm o formato legado enquanto não habilitadas. Em cada migração, cliente lê o estado antigo, divide sem perda e confirma documento raiz, módulos e páginas de arquivo na mesma transação. Se a transação falhar nada é removido. Regras também impedem um cliente 8.0.2 de substituir uma conta já modular pelo save legado. Após a migração use 8.0.3+ em todos os dispositivos.

## Onde os dados ficam

`players/{uid}`: núcleo econômico (cash, pistons, fragments, bills), nome usado nas regras de operações compartilhadas, recibos idempotentes, identificadores de filiais, revisão e manifesto de versões. Não contém estoque, oficina ou histórico completo.

Subcoleção `players/{uid}/modules803`, cada documento com **state** da matriz, **branches.{ID}** da filial, rev e updated:

| Documento | Informações |
|---|---|
| perfil | XP, nível, capacidade, VIP, CarPass, carreira, identidade e progressão |
| veiculos | Estoque, colecionáveis, favoritos e custódia/reservas |
| oficina | Projetos de restauração, ordens e peças |
| logistica | Viagens e entregas, viagens das filiais |
| agendamentos | Propostas, conversas, contratos bancários, prazos e tarefas |
| estatisticas | Vendas, lucros, contadores e fatos |
| historico | Últimas 100 movimentações, série de patrimônio e contagem de páginas |
| sistemas | Outros dados e campos legados/futuros não classificados, bolsa, loteria e correio |

Subcoleção `history803`: páginas imutáveis de até 100 registros retirados do extrato ativo. Disponíveis no Banco Central → Visão Geral → Consultar histórico. O sistema não recria registros já descartados por versões anteriores.

## Consultar e editar diretamente no Firebase

Para editar saldo mude `players/{uid}.state.cash` (inteiro não negativo). Para editar nível abra `modules803/perfil.state.level`; estoque em `modules803/veiculos.state.inventory`; restauro em `modules803/oficina.state.empire.salvage`.

**Edite com o jogador desconectado ou em manutenção.** Ao editar um documento de módulo pelo Console, aumente também `players/{uid}.refresh803` (inteiro). Não modifique o rev do documento nem o manifesto de versões, que são controlados em transações pelo motor. O refresh força nova leitura de todos os módulos; após re-login as informações serão reconstituídas. O cache nunca é usado se o manifesto ou o refresh estiver divergente.

O Console administrativo do jogo valida e audita mudanças; alterações diretas no Firestore Console não geram automaticamente auditoria do jogo. Não altere custódia, direitos compartilhados ou recibos isoladamente.

## Custos, segurança e limites

- Em sessão aquecida sempre lê o núcleo e permissões/relógios necessários. Os módulos inalterados são reaproveitados por revisão (cache em memória isolado por UID); os módulos novos, expirados ou invalidados são lidos. Na abertura e após mudanças externas poderá haver mais leituras; grava apenas domínios modificados em uma transação.
- O motor antigo ainda trabalha sobre um agregado reconstituído em memória para preservar temporizadores e interdependências (não faz consulta à base para cada campo). A separação física não implica que cada comando já execute um motor exclusivamente independente; a migração de código continuará conforme medição.
- O núcleo conserva caixa e os poucos campos referenciados nas regras de Bolsa/Loteria/clubes. As regras de acesso dos módulos verificam UID/papéis e versão do manifesto.
- Os módulos são documentos por domínio/UID, não por veículo; a matriz e as filiais são seções separadas em cada domínio. Divisão em páginas de estoque só deve ser necessária quando o volume se aproximar do limite por documento.
- Medição local distingue espera de fila, leitura (tempo de parede com paralelismo), processamento, confirmação SDK (estimativa, não tempo isolado do servidor) e renderização. Não representa faturamento real; nenhuma telemetria é gravada no Firebase.
- O Spark não executa funções quando todos os clientes estão offline. O relógio do jogo e a conciliação de entregas continuam recuperando prazos ao voltar; as contagens por segundo são locais.
