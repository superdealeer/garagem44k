# Publicar Garagem 44K Black Edition
## Maneira simples (não precisa de terminal)
1. Extraia o ZIP. A raiz do repositório deve conter **index.html**, **styles.css**, **src/** e **assets/**. Não suba o ZIP fechado e não deixe esses arquivos escondidos dentro de uma segunda pasta.
2. Entre no seu repositório GitHub. Em **Add file → Upload files**, envie os arquivos e pastas extraídos (inclua .nojekyll). Faça o commit na branch principal.
3. Abra **Settings → Pages → Build and deployment → Source**. Escolha **Deploy from a branch**; escolha **main** (ou a branch principal) e **/(root)**. Clique Save.
4. Aguarde o deploy terminar. Na mesma tela, o GitHub mostra a URL da página. Abra essa URL (não a página github.com com o código).
5. Se o navegador ficar na página de carregamento, abra F12 → Console/Network e confirme se index.html, styles.css e src/app.js retornaram HTTP 200. Caminhos são relativos; não altere por caminhos /src/ ou /assets/.
## Maneira automatizada
O ZIP inclui .github/workflows/pages.yml. Se usar o arquivo, em Settings → Pages → Source selecione **GitHub Actions** em vez de Deploy from a branch. Em Actions, abra Publicar Garagem 44K e execute Run workflow. Os testes rodam antes da publicação.
## Modo local sem conta real
Abra um terminal na pasta e rode `python -m http.server 8080`, depois acesse http://localhost:8080. Não abra o index.html diretamente no Windows porque módulos JS precisam de HTTP.
A versão pronta para Pages não precisa de Node para jogar. LocalStorage mantém dados por navegador e origem; um save de localhost não aparece automaticamente no domínio do GitHub Pages. Firebase permanece opcional, desativado por padrão. Para habilitar, consulte README e src/firebase-config.js; configure Authentication, Firestore, domínio autorizado e regras do seu projeto.
O jogo não usa checkout real, API paga, cartão, Pix, anúncios reais ou Cloud Functions.
