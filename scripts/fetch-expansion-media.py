"""Fetch only Wikipedia lead Wikimedia photos and retain source/license page.
No fabricated credit: metadata is extracted from Commons where available."""
import concurrent.futures, subprocess, re, html, pathlib, json, urllib.parse
root=pathlib.Path(__file__).resolve().parents[1]
keys=set(re.findall(r'"([^"]+)"(?:,\d+)?\],?\s*$',(root/'src/expansion.js').read_text(),re.M))
existing=(root/'src/media.js').read_text()
keys=[k for k in keys if not re.search(r'(^|\n)\s*(?:"'+re.escape(k)+r'"|'+re.escape(k)+r')\s*:',existing)]
def get(url, timeout=15):
 p=subprocess.run(['curl','-fsSL','--max-time',str(timeout),url],capture_output=True)
 return p.stdout if p.returncode==0 else b''
def fetch(key):
 source='https://en.wikipedia.org/wiki/'+urllib.parse.quote(key,safe='_()')
 page=get(source).decode(errors='replace')
 m=re.search(r'<meta property="og:image" content="([^"]+)"',page)
 if not m:return key,None
 url=html.unescape(m[1]); p=urllib.parse.urlparse(url)
 if 'wikimedia.org' not in p.netloc or '/commons/' not in p.path:return key,None
 match=re.search(r'/commons/thumb/[^/]+/[^/]+/([^/]+)/',p.path)
 if not match:return key,None
 name=urllib.parse.unquote(match[1]); file='https://commons.wikimedia.org/wiki/File:'+urllib.parse.quote(name.replace(' ','_'),safe='():')
 # Use exact wiki lead URL to avoid guessing thumbnail paths; local cache is preferred.
 data=get(url,22)
 if not data or len(data)<2000:return key,None
 ext='.jpg' if data[:2]==b'\xff\xd8' else '.png' if data[:8]==b'\x89PNG\r\n\x1a\n' else '.webp' if data[:4]==b'RIFF' else None
 if not ext:return key,None
 path=root/'assets'/('exp-'+re.sub(r'[^a-z0-9]+','-',key.lower()).strip('-')+ext); path.write_bytes(data)
 # Link to authoritative license/attribution. Avoid implying a license when metadata not returned.
 commons=get(file,12).decode(errors='replace')
 lic=re.search(r'Creative Commons Attribution(?:-Share Alike)? [0-9.]+(?: International| Unported)?',commons)
 author=re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>',commons,re.S)
 a=html.unescape(re.sub('<[^>]+>',' ',author[1])).strip() if author else ''
 a=' '.join(a.split())[:180]
 if not a or not lic:
  # Retain original source page and exact media reference; use remote only when authorship/license not verified.
  # Do not bundle without verified attribution.
  path.unlink(missing_ok=True)
  return key,dict(image=url,source=source,file=file,author=a or 'Autoria na ficha do Commons',license=lic[0] if lic else 'Consulte a licença na página do arquivo')
 return key,dict(local='assets/'+path.name,image=url,source=source,file=file,author=a,license=lic[0])
out={}
with concurrent.futures.ThreadPoolExecutor(max_workers=16) as e:
 for key,data in e.map(fetch,sorted(keys)):
  if data:out[key]=data
  print(key,'OK' if data else 'missing',flush=True)
(root/'src/expansion-media.js').write_text('export const expansionMedia = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')
print('Total',len(out),'/',len(keys))
