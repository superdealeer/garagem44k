"""Smoke do frontend em Chromium local. Não autentica nem altera Firebase.
Executar com servidor HTTP ativo e Playwright/Chromium instalados.
A fase após tutorial monta somente HTML de fixtures, sem modo de jogo offline.
"""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    page = browser.new_page(viewport={'width':1440,'height':900})
    errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.route('**/firebasejs/**',lambda route:route.abort()) # nunca chama o projeto real
    page.goto(os.environ.get('GAME_URL','http://127.0.0.1:8080/'),wait_until='networkidle')
    page.get_by_role('button',name='Começar minha garagem').click()
    for _ in range(2):page.get_by_role('button',name='Continuar →').click()
    page.get_by_role('button',name='Abrir minha concessionária').click()
    assert page.locator('#swipe-card').is_visible()
    page.get_by_role('button',name='Pular',exact=True).click()
    page.get_by_role('button',name='Confirmar',exact=True).click()
    assert page.get_by_role('heading',name='Sua concessionária começa agora').is_visible()
    page.reload(wait_until='networkidle')
    assert page.get_by_role('heading',name='Sua concessionária começa agora').is_visible()
    page.get_by_role('button',name='Criar conta',exact=True).click()
    assert page.get_by_text('Firebase não configurado.',exact=False).is_visible()
    page.reload(wait_until='networkidle')
    print('Tutorial, gate, reload, registro sem configuração: OK')
    # Fixture isolada: apenas verifica renderização, não executa transações.
    for w in [1440,390,360]:
      page.set_viewport_size({'width':w,'height':900 if w==1440 else 844})
      for screen in ['sales','chat','market','auctions','store','rank','events','club','rewards','profile','favorites','admin']:
        result=page.evaluate('''async page => {
          const v=await import('./src/views.js'), b=await import('./src/beta-ui.js'), e=await import('./src/engine.js');
          const s=e.newGame('Concessionária teste');s.tutorialComplete=true;s.uiRole='admin';const u={uid:'fixture',email:'fixture@example.test'};
          const screens={sales:()=>v.sales(s)+b.broadcastPanel({},s),chat:()=>v.chats(s,null,'real')+b.socialReal(s,{},u),market:()=>v.market(s,'all','Todas','',1,false,{}),auctions:()=>v.auctions(s,'active')+b.sharedAuctions(s,{},u),store:()=>v.store(s,'overview'),rank:()=>v.ranking(s,[],'all',u),events:()=>v.events(s,{}),club:()=>v.club(s,'all','admin'),rewards:()=>v.rewards(s,1),profile:()=>v.profile(s,u,'overview','Todas'),favorites:()=>b.favoritesPage(s),admin:()=>b.adminPage(s,'admin',{players:[]},{})};
          document.querySelector('#app').innerHTML=v.shell(s,page,screens[page](),'firebase',u,'','admin');
          return {width:document.documentElement.scrollWidth-innerWidth,heading:!!document.querySelector('main.content h1')};
        }''',screen)
        assert result['heading'],(screen,w,result)
        assert result['width']<=2,(screen,w,result)
      print(f'12 telas, largura {w}px: OK')
    assert not errors,errors
    browser.close()
