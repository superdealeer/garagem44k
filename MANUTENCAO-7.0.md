# Controle de manutenção
A versão 7.0 inicia bloqueada para usuários sem papel `admin`. GM e moderador também ficam fora. O proprietário deve manter o modo fechado durante os testes.
1. Entre com a conta administrativa, papel `admin` na coleção `roles`.
2. Central administrativa → Estado do servidor → Somente administradores → Aplicar. No primeiro acesso administrativo à versão, o bloqueio também é registrado automaticamente caso ainda não exista. Isso registra o bloqueio no documento `world/current`.
3. Publique o arquivo `firestore.rules` pelo Console Firebase → Firestore Database → Regras → Publicar. Nenhuma função ou Blaze é necessário. O GitHub Pages não tem credenciais para publicar as regras. As regras impedem mutações de jogo quando `world/current.maintenance.enabled` está verdadeiro e permitem leitura pública do estado sem expor contas.
4. Para abrir, selecione Liberar ao público, confirme e aguarde a sincronização. O código atualiza o estado global e `publicStats/maintenance` para que visitantes sem login também vejam a abertura.
5. Se o painel alertar que o estado público não foi publicado, revise as regras, publique-as e repita a operação.
A tela de manutenção do frontend não substitui as regras de segurança. Clientes antigos, modificados ou caches podem ignorar o frontend; a proteção definitiva depende da publicação das regras. Não há execução em segundo plano quando todos os clientes estão desconectados.
