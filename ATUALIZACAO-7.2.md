# Garagem 44K 7.2 — Expansão de carreira (homologação)
**27/12/2026 · Sem reset de contas · Sem novo menu lateral**

## Onde encontrar
- **Vendas:** 44K News também exibe acontecimentos econômicos de seis horas, com efeito sobre preços; relacionamento dos NPCs, fidelidade, ofertas de clientes recorrentes, encomendas de frota de dois ou três veículos, prazo de sete dias, recompensa e reputação.
- **Garagem:** cada unidade possui registro individual (número de série, quilometragem, proprietários anteriores, primeira aquisição, procedência, autenticidade, histórico de transferência, serviços, exposições e premiações). Raridade e histórico podem alterar o valor. A ficha técnica de fábrica continua separada. Quilometragem inicial é simulada, dados anteriores desconhecidos não são reconstruídos como fatos. A oficina oferece dez categorias de preparação, inclusive compra em dinheiro virtual.
- **Eventos → Contratos:** preserva os três níveis rotativos de parceria (5%, 10% e 15%). Parceiros favorecem ofertas e encomendas da marca; exposição de parceiros disponível para modelos correspondentes.
- **Eventos → Exposições:** seis competições estratégicas, mais encontro de fabricantes parceiros. Inscrições gratuitas, carro fica reservado durante a competição e resultado em 15 minutos; rivalidade simulada com NPCs. Não é um simulador de corrida.
- **Concessionária → Estratégia:** quatro especializações e três pesquisas por especialização; seis etapas de expansão, estoque separado por filial, gerente, equipe, custos de operação por transação, vendas, metas, reputação e resultado. Franquias antigas continuam acessíveis.
- **Ferro-velho → Achados/Lotes:** busca por área, inclusive modelos até 2025, investigação de origem, negociação, preservação original com documentação e entrega de 24h, restauração tradicional de seis fases e investigação longa de 48h. Lotes permanecem com reserva e reembolso.
- **Perfil → Evolução:** oito objetivos de estilo de jogo; recompensa de dinheiro virtual + XP, reconhecimento no ranking. 
- **Clube 44K → Clubes:** emblema selecionável, tema, sede, cargos, conversa privada, pesquisa cooperativa semanal, exposição, ranking interno e feira via anúncios do Marketplace. As novas salas exigem publicação das regras Firestore deste commit. Clubes anteriores não são apagados.
- **Leilão:** CTA "Dar lance" registra diretamente o próximo lance mínimo; ficha continua acessível separadamente. Reserva inclui as taxas e o frete já existentes. Registros individuais preservados no recebimento.
- **Administração → Comunicados:** controle dos acontecimentos econômicos; modo automático também disponível.

## Firestore (Spark)
Para ativar as novas funcionalidades privadas de clube, publique o arquivo `firestore.rules` desta versão em Firebase Console → Firestore Database → Regras. Não requer Cloud Functions, Storage pago ou Blaze. O aplicativo usa as coleções existentes; adiciona apenas subcoleções `clubs70/{id}/details`, `messages` e `contributions`. A regra exige associação atual para leitura, proprietário para editar identidade/cargos, remetente autenticado para escrever o chat e contribuição própria. O aplicativo apresenta um aviso na comunidade caso as regras ainda não estejam publicadas. O modelo de segurança continua sendo o anterior, voltado a um grupo de confiança com lógica transacional no navegador (não é um servidor autoritativo antitrapaça).

## Homologação
Executar `npm test` (166 testes, incluindo nove específicos desta versão). Workflow de homologação no GitHub executa também Firestore emulado e Chromium. O teste de navegador local não pôde iniciar porque o executável Chromium deste ambiente não estava instalado por completo; aguardar workflow remoto. Não foram alteradas as imagens originais do catálogo, nem a configuração de manutenção. A ativação pública permanece uma decisão administrativa.
