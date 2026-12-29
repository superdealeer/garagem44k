# 7.5.5 — Catálogo e academia 44K

- 91 registros inéditos (86 modelos-base e 5 pinturas adicionais), programados em instantes absolutos com intervalos de 24 horas: 29/12/2026, 10:30 BRT a 29/03/2027, 10:30 BRT.
- Os 407 registros anteriores mantêm seus IDs; os 48 exclusivos de eventos foram preservados sem edição dos registros.
- Coleções agrupadas por perfil; segmentos correspondem à carroceria; categoria determina aquisição. Preços, raridade e nível 1–100 são regras de economia virtual, não cotação FIPE.
- 310 registros possuem referências de auditoria, 253 possuem pelo menos um campo técnico efetivamente confirmado, os restantes têm lacunas ou notas. Campos não confirmados são indicados como não informados; potência de simulação não é apresentada como potência de fábrica. A versão de mercado e links das fontes aparecem na ficha. Imagens são ilustrações conceituais geradas para showroom.
- Variantes de pintura herdam os dados mecânicos, preço e requisito do modelo-base, preservando data, ID, arte e cor. Os novos veículos raros permanecem no canal de leilão; o calendário não cria presentes gerais.
- Academia de 19 etapas usa os menus e motor de domínio, com recursos de prática local a partir da etapa de estoque. As ações de proteção, preparação, anúncio, funcionário, conta, ferro-velho, lance, missão e pesquisa usam os comandos originais. O visitante inicia a conta real do zero. Nenhuma operação de treinamento é enviada ao Firestore.
- Catálogo canônico: `src/catalog-data/vehicles-01.json` a `vehicles-08.json`; exportação integral com `npm run catalog:export -- veiculos-completo.json`. Configurações existentes do Firestore continuam prevalecendo sobre a origem, exceto herança de dados mecânicos da pintura.
