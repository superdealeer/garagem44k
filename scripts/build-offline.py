"""Gera uma edição HTML autônoma. O projeto modular permanece a fonte oficial.
Requer Python 3, Node.js/npm e Internet para baixar esbuild na primeira execução.
Uso: python scripts/build-offline.py [destino.html]
"""
import base64, pathlib, subprocess, tempfile, sys, re, mimetypes
root = pathlib.Path(__file__).resolve().parents[1]
dest = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'Garagem 44K - jogar.html'
config = (root/'src/firebase-config.js').read_text()
if re.search(r'enabled\s*:\s*true',config):
    raise SystemExit('Desabilite o Firebase no arquivo de configuração antes de gerar a edição offline.')
def data_uri(path):
    return 'data:'+ (mimetypes.guess_type(str(path))[0] or 'application/octet-stream') +';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
with tempfile.TemporaryDirectory() as temp:
    out = pathlib.Path(temp)/'bundle.js'
    npm = 'npm.cmd' if sys.platform == 'win32' else 'npm'
    subprocess.run([npm,'exec','--yes','--package=esbuild@0.25.12','--','esbuild','src/app.js','--bundle','--format=iife',f'--outfile={out}'],cwd=root,check=True)
    js=out.read_text(encoding='utf-8')
css=(root/'styles.css').read_text(encoding='utf-8')
for path in (root/'assets').iterdir():
    if path.is_file():
        local='assets/'+path.name
        uri=data_uri(path)
        js=js.replace(local,uri)
        css=css.replace(local,uri)
index=(root/'index.html').read_text(encoding='utf-8')
index=re.sub(r'<link\s+rel="stylesheet"\s+href="styles.css"\s*/?>',lambda m:'<style>'+css+'</style>',index)
index=re.sub(r'<script\s+type="module"\s+src="src/app.js"\s*></script>',lambda m:'<script>'+js.replace('</script','<\\/script')+'</script>',index)
index=index.replace('assets/logo.svg',data_uri(root/'assets/logo.svg'))
dest.write_text(index,encoding='utf-8')
print('Edição offline criada:',dest,dest.stat().st_size,'bytes')
