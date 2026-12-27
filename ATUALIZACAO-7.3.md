# Garagem 44K 7.3 — patch de encerramento de 2026

**27/12/2026 • Horário de Brasília**

## Jogabilidade
- Casa de Leilões: agenda diária determinística, um modelo por marca elegível, dez minutos por disputa, até quatro leilões oficiais simultâneos. Supercoleção às 15h, em rotação dos modelos principais.
- CarPass, VIP, Fragmentos, Exclusivo de Eventos e Supercoleção não são aceitos como anúncios de jogadores. A opção de encontros raros de categorias exclusivas a 1500% não foi ativada.
- Lotes de 2–5 exemplares: anúncio único por jogador, duração de uma hora, cartões individuais associados ao preço total, custódia, histórico e entrega com taxas. Achados de galpão continuam em Ferro-Velho; lotes de galpão agora em Leilão.
- Limites de arremates e anúncios por janela de oito horas. NPCs da casa têm histórico determinístico e os lances humanos são registrados no Firestore.
- Conquistas e objetivos de carreira com dez graus, resgate individual e progressivo.
- 2027 com calendário distribuído (até dois modelos principais por semana), classificação de especiais como evento e motos após os automóveis. Cores previamente programadas mantêm intervalo de sete dias a partir da respectiva estreia. As campanhas de estreia são calculadas a partir de 15 dias antes.
- 140 variantes de cor com artes próprias em dez atlas WebP. As cores são versões relacionadas ao principal, sem precisar colecionar a mesma carroceria duas vezes; alternância visual a cada dez minutos para cores elegíveis.

## Interface
- Atualização incremental do DOM, proteção durante gestos, foco e edição; menus, rolagem, detalhes, cartões abertos e cronômetros preservados, sem reiniciar a página.
- Login diário e Temporada no formato de pista, prévia agrupada de recompensas (consulta sem resgate), ajustes de leitura em telas pequenas; 44K News, galpões e coleções com contraste e emblemas centralizados.
- Clube reorganizado em atalhos ilustrados. Tutorial atualizado para mostrar onde estão os sistemas.
- Atualizações e correio incluem o patch; cache PWA 730.

## Administração
Painel › Contas e permissões: editor avançado de valores escalares existentes (tipos validados, campos protegidos continuam em editores específicos).
Painel › Economia programável: período de início/fim BRT, multiplicadores XP e lucro, limites de operações por canal.
O catálogo e a arte continuam editáveis pelo Studio e cadastro de veículos.

## Homologação e publicação
Rodar `npm test`; o fluxo GitHub Pages também executa testes Firebase Auth/Firestore em emulador e testes Chromium. As regras em `firestore.rules` precisam ser publicadas na instância Firebase efetiva antes de liberar leilões novos. A manutenção continua sendo controlada pelo documento de configuração existente; o padrão local permanece protegido.

A arquitetura continua estática, com Firebase Spark (Authentication/Firestore, sem Cloud Functions). Calendário e NPCs são calculados pelo cliente; liquidação acontece quando um cliente conectado sincroniza após o vencimento. Isso não é um servidor autoritativo, e precisa de homologação com múltiplas contas antes da liberação pública. Os lotes de galpão têm rivais NPC; não são lotes compartilhados entre contas. O editor avançado não permite modificar identificadores, credenciais, custódia ou objetos de integridade livremente. Revisar renders individuais e validar aparelhos físicos: as artes são conceituais e a popularidade das cores é uma escolha estética, não uma estatística de vendas.
