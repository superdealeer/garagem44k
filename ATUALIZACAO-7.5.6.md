# 7.5.6 — Black Edition, prévia administrativa
- Corrige a reconstrução desnecessária do cartão de propostas ao cruzar o breakpoint e atualiza o guia de treinamento sem desmontar o cartão.
- Tema Automotive Telemetry Dark isolado por edição; world/current.theme.edition756: preview (admin), public, traditional. O modo padrão é a prévia administrativa. A alteração exige papel admin confirmado e gera auditoria. O Studio mantém a edição ao editar outros campos do tema.
- Sanfona estrita, HUD numérico, 44K News retrátil, cards com classificação visual, margem bruta de estoque, deck e ações de exemplar existentes, probabilidade estimada de negociação, cores do pedido VIP. Mantém o sistema de negociação e as restrições de aquisição.
- Central de alertas: entregas, cotas completamente recuperadas, novos veículos/eventos, correio e preferência de avisos de missões. Preferências por UID e caixa por matriz/filial no navegador; sem push com o jogo fechado e sem novos documentos Firestore.
- Feedback de ação assíncrona após 180 ms, sem trocar o texto.
- Rollback visual por Administração > Restaurar tradicional, sem restaurar dados de jogo.
- Testes: catálogo 498 registros, testes unitários, testes novos de edição/notificações e verificação de smoke nas quatro larguras. Homologação real exige Chromium e Firebase Emulator no CI.
