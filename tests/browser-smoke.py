"""Smoke do frontend em Chromium local. Não autentica nem altera Firebase.
Executar com servidor HTTP ativo e Playwright/Chromium instalados.
A fase após tutorial monta somente HTML de fixtures, sem modo de jogo offline.
"""
from playwright.sync_api import sync_playwright
import os,json
from pathlib import Path
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    page = browser.new_page(viewport={'width':1440,'height':900},has_touch=True)
    errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.route('**/src/firebase-config.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='export const firebaseConfig={enabled:false,emulator:false};'))
    page.route('**/src/vendor/firebase/**',lambda route:route.abort()) # nunca chama o projeto real
    page.goto(os.environ.get('GAME_URL','http://127.0.0.1:8080/'),wait_until='networkidle')
    page.get_by_role('button',name='Começar minha garagem',exact=False).click()
    for _ in range(2):page.get_by_role('button',name='Continuar →').click()
    page.get_by_role('button',name='Abrir minha concessionária').click()
    assert page.locator('#swipe-card').is_visible()
    # Teste do gesto real com ponteiro; a primeira missão é dispensar.
    box=page.locator('#swipe-card .request-name h2').bounding_box()
    page.mouse.move(box['x']+box['width']*.8,box['y']+box['height']/2)
    page.mouse.down()
    page.mouse.move(box['x']+box['width']*.8-120,box['y']+box['height']/2,steps=8)
    page.mouse.up()
    assert page.locator('#swipe-card').is_visible()
    # Guard the actual DOM identity during breakpoint changes (not just appearance).
    page.evaluate("window.resizeCardNode=document.querySelector('#swipe-card .request-name h2')")
    # Toque real por CDP no Chromium, com captura em superfície imóvel.
    page.set_viewport_size({'width':390,'height':844})
    page.locator('#swipe-card .request-name h2').scroll_into_view_if_needed()
    assert page.evaluate("window.resizeCardNode === document.querySelector('#swipe-card .request-name h2') && window.resizeCardNode.isConnected")
    old=page.locator('#swipe-card').get_attribute('data-id')
    box=page.locator('#swipe-card .request-name h2').bounding_box()
    x=round(box['x']+box['width']*.85); y=round(box['y']+box['height']*.5)
    assert page.evaluate('(p)=>!!document.elementFromPoint(p[0],p[1])?.closest("#swipe-card .request-name")',[x,y]),(x,y,box)
    cdp=page.context.new_cdp_session(page)
    cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    for distance in range(12,145,12):
      cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-distance,'y':y+2}]})
      page.wait_for_timeout(17)
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    page.wait_for_function('(old)=>document.querySelector("#swipe-card")?.dataset.id!==old',arg=old,timeout=5000)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+2')
    page.set_viewport_size({'width':1440,'height':900})
    page.get_by_role('button',name='Pular',exact=True).click()
    page.get_by_role('button',name='Confirmar',exact=True).click()
    assert page.get_by_role('heading',name='Sua concessionária começa agora').is_visible()
    page.reload(wait_until='networkidle')
    assert page.get_by_role('heading',name='Sua concessionária começa agora').is_visible()
    page.get_by_role('button',name='Criar conta',exact=True).click()
    assert page.get_by_text('Firebase não configurado.',exact=False).is_visible()
    page.reload(wait_until='networkidle')
    print('Tutorial, gate, reload, registro sem configuração: OK')
    # Cada largura recebe uma página nova. Alterar a largura da sessão anterior
    # disparava o listener de responsividade do tutorial, que pode reconstruir
    # a tela de cadastro depois da montagem do HTML de teste (corrida de eventos).
    page.close()
    for w in [1920,1440,390,360,320]:
      page=browser.new_page(viewport={'width':w,'height':900 if w>=1024 else 844},has_touch=True)
      page.on('pageerror',lambda err:errors.append(str(err)))
      page.route('**/src/firebase-config.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='export const firebaseConfig={enabled:false,emulator:false};'))
      page.route('**/src/vendor/firebase/**',lambda route:route.abort())
      page.goto(os.environ.get('GAME_URL','http://127.0.0.1:8080/'),wait_until='networkidle')
      page.get_by_role('button',name='Começar minha garagem',exact=False).wait_for()
      layout757=page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js'),t=await import('./src/presentation/cockpit758.js'),m=await import('./src/variant-deck.js'),d=await import('./src/dom73.js');const s=e.newGame('Black Edition');s.tutorialComplete=true;s.uiRole='admin';const app=document.querySelector('#app');document.documentElement.dataset.edition756='telemetry';const body=v.market(s,'all','Todas','',1,false,{black757:true,unified770:true},6,8);app.innerHTML=v.shell(s,'market',body,'firebase',{uid:'fixture'},'','admin',0,true);t.organizeCockpit758(app.querySelector('.sidebar'),'market','management');m.mountVariantDeck(app);const deck=app.querySelector('[data-variant-deck]'),node=deck.querySelector('[data-deck-position=active]');const fresh=document.createElement('template');fresh.innerHTML=v.market(s,'all','Todas','',1,false,{black757:true,unified770:true},6,8);d.patchDOM(app.querySelector('.content'),Object.assign(document.createElement('main'),{className:'content',innerHTML:fresh.innerHTML}));const hud=app.querySelector('.black-hud757').getBoundingClientRect(),rail=app.querySelector('.rail757').getBoundingClientRect(),content=app.querySelector('.content').getBoundingClientRect();const workspace=app.querySelector('.cockpit758');workspace?.classList.add('telemetry-open758');const openedRail=app.querySelector('.rail757').getBoundingClientRect().width;workspace?.classList.remove('telemetry-open758');return {openedRail,stable:node.isConnected&&deck===app.querySelector('[data-variant-deck]'),hud:Math.round(hud.width),rail:Math.round(rail.width),center:Math.round(content.width),overflow:document.documentElement.scrollWidth-innerWidth,menus:app.querySelectorAll('.nav-group758 .nav-item').length,stage:Math.round(app.querySelector('.stage758').getBoundingClientRect().height),dock:Math.round(app.querySelector('.dock757').getBoundingClientRect().bottom),duplicate:app.querySelectorAll('.content .car-grid').length};}""")
      assert layout757['stable'] and layout757['overflow']<=2 and layout757['menus']==14 and layout757['duplicate']==0 and layout757['stage']>0 and layout757['dock']<= (900 if w>=1024 else 844),(w,layout757)
      assert layout757['hud']>=w-2 and layout757['center']>0,(w,layout757)
      # Regression 8.0.7: an extra grid item used to place main in the rail
      # column and move the actual rail into a second row.
      geometry807=page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js');const s=e.newGame('HUD 807');Object.assign(s,{tutorialComplete:true,ownerUid:'fixture807'});const app=document.querySelector('#app'),out=[];for(const page of ['sales','detran','bank','market','stock','workshop','events','auctions','profile','admin']){app.innerHTML=v.shell(s,page,'<section>Conteúdo</section>','firebase',{uid:'fixture807'},'','admin',0,true);const stage=app.querySelector('.stage758'),content=stage.querySelector('.content'),rail=stage.querySelector('.rail757'),a=stage.getBoundingClientRect(),b=content.getBoundingClientRect(),r=rail.getBoundingClientRect();out.push({page,children:[...stage.children].map(x=>x.classList[0]),clock:!!app.querySelector('[data-server-clock806]'),stage:a.width,center:b.width,dx:b.left-a.left,dy:b.top-a.top,rail:r.width,railY:r.top-a.top});}return out;}""")
      for g in geometry807:
        assert g['children']==['content','rail757'] and not g['clock'],(w,g)
        assert abs(g['dx'])<=2 and abs(g['dy'])<=2 and g['center']>=g['stage']-g['rail']-3,(w,g)
        if g['rail']>0: assert abs(g['railY'])<=2,(w,g)

      if w>=1024: assert layout757['rail']==0 and 250<=layout757['openedRail']<=360,(w,layout757)
      # Cards com dois botões não podem ocultar preço/ficha. O carrinho acompanha Favoritos.
      nav770=page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js');const s=e.newGame('HUD 770');Object.assign(s,{tutorialComplete:true,ownerUid:'fixture',uiRole:'admin',cash:1e9});const app=document.querySelector('#app');app.innerHTML=v.shell(s,'market',v.market(s,'regular','Todas','',1,false,{black757:true,unified770:true,pane758:'catalog'},6,8),'firebase',{uid:'fixture'},'','admin',0,true,{tab:'regular'});const fav=app.querySelector('[data-tab=favorites]').getBoundingClientRect(),cart=app.querySelector('.hud-cart770').getBoundingClientRect();return {sameRow:Math.abs(fav.top-cart.top)<2,overlap:[...app.querySelectorAll('.vehicle-flip-card:has(.vehicle-quick-action)')].some(c=>c.querySelector('.vehicle-front-hint').getBoundingClientRect().bottom>c.querySelector('.vehicle-quick-action').getBoundingClientRect().top),count:app.querySelectorAll('.vehicle-quick-action .btn').length,overflow:document.documentElement.scrollWidth-innerWidth};}""")
      assert nav770['sameRow'] and not nav770['overlap'] and nav770['count']>=2 and nav770['overflow']<=2,(w,nav770)
      strip=page.locator('.hud-navigation770 nav')
      menu=strip.evaluate("""el=>({rows:[...el.children].map(b=>Math.round(b.getBoundingClientRect().top)),overflow:el.scrollWidth-el.clientWidth,nowrap:[...el.querySelectorAll('button')].every(b=>getComputedStyle(b).whiteSpace==='nowrap')})""")
      assert max(menu['rows'])-min(menu['rows'])<=1 and menu['nowrap'],(w,menu)
      if menu['overflow']>5:
        strip.evaluate("e=>e.scrollLeft=0")
        box=strip.bounding_box()
        x=box['x']+box['width']*.8;y=box['y']+box['height']*.4
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-min(160,box['width']*.5),y,steps=8);page.mouse.up()
        assert strip.evaluate("e=>e.scrollLeft")>5,(w,'mouse drag')
        page.mouse.move(x,y);page.mouse.wheel(0,1000)
        page.wait_for_timeout(120)
        assert strip.evaluate("e=>e.scrollLeft>=e.scrollWidth-e.clientWidth-3"),(w,'wheel reaches final tab')
        if w<=430:
          strip.evaluate("e=>e.scrollLeft=0")
          # Real horizontal touch input; avoid tapping actionable tab.
          cdp=page.context.new_cdp_session(page)
          tx,ty=round(x),round(y)
          cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':tx,'y':ty}]})
          for dx in range(20,141,20):
            cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':tx-dx,'y':ty}]})
          cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
          page.wait_for_timeout(300)
          assert strip.evaluate("e=>e.scrollLeft")>5,(w,'touch swipe')

      if os.environ.get('DECK_SCREENSHOTS'):
        page.evaluate("async()=>{const e=document.querySelector('.showroom758 [data-deck-position=active] .deck-art img.car-photo');try{await e?.decode()}catch{}}")
        page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'cockpit-market-{w}.png'))
      deal758=page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js'),t=await import('./src/presentation/cockpit758.js'),d=await import('./src/dom73.js');const s=e.newGame('Soares Motors');s.tutorialComplete=true;s.uiRole='admin';const u=s.inventory[0];s.proposals.unshift({id:'cockpit-test',name:'Marina Duarte',style:'flexível',type:'sell',modelId:u.modelId,desiredModelId:u.modelId,exactBonus:8,unitId:u.id,target:50000,floor:40000,ceiling:65000,condition:u.condition,defaultRisk:5,expiresAt:Date.now()+300000});const app=document.querySelector('#app');const body=v.sales(s,'',{black757:true,showBulk:false,pane:'deal'});app.innerHTML=v.shell(s,'sales',body,'firebase',{uid:'fixture'},'','admin',0,true);t.organizeCockpit758(app.querySelector('.sidebar'),'sales','management');const active=app.querySelector('#swipe-card .request-name h2'),fresh=document.createElement('main');fresh.className='content';fresh.innerHTML=body;d.patchDOM(app.querySelector('.content'),fresh);return {stable:active.isConnected&&active===app.querySelector('#swipe-card .request-name h2'),art:!!app.querySelector('.deal-art758'),dock:Math.round(app.querySelector('.dock757').getBoundingClientRect().bottom),overflow:document.documentElement.scrollWidth-innerWidth,cta:!!app.querySelector('.cockpit-actions758 .primary'),goals:!app.querySelector('.sales-after752'),context:app.querySelectorAll('.hud-navigation770 nav .hud-tab770').length};}""")
      # A geometria deve ocupar toda a largura útil, não só evitar overflow.
      assert page.locator('.deal758 .deal-stage758').evaluate("(e)=>e.getBoundingClientRect().width >= e.closest('.deal758').clientWidth-3")
      assert page.locator('.deal758 .deal-money758').evaluate("(e)=>e.getBoundingClientRect().width >= e.closest('.deal758').clientWidth-3")
      assert deal758['stable'] and deal758['art'] and deal758['cta'] and deal758['goals'] and deal758['context']==4 and deal758['overflow']<=2,(w,deal758)
      assert page.locator('.hud-navigation770 nav').evaluate("el=>new Set([...el.children].map(b=>Math.round(b.getBoundingClientRect().top))).size===1"),(w,'Vendas')
      if os.environ.get('DECK_SCREENSHOTS'):
        page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'cockpit-sales-{w}.png'))
      eventNav=page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js');const s=e.newGame('HUD Eventos');s.tutorialComplete=true;s.ownerUid='fixture';document.querySelector('#app').innerHTML=v.shell(s,'events','<div>Eventos</div>','firebase',{uid:'fixture'},'','admin',0,true,{tab:'contracts'});const el=document.querySelector('.hud-navigation770 nav');return {count:el.children.length,rows:new Set([...el.children].map(b=>Math.round(b.getBoundingClientRect().top))).size,overflow:document.documentElement.scrollWidth-innerWidth};}""")
      assert eventNav['count']==4 and eventNav['rows']==1 and eventNav['overflow']<=2,(w,eventNav)

      page.evaluate("document.documentElement.dataset.edition756='traditional';document.querySelector('#app').replaceChildren()")
      features=page.evaluate("""async()=>{
        const E=await import('./src/engine.js'),tr=await import('./src/transport.js'),tu=await import('./src/transport-ui.js'),D=await import('./src/detran762.js'),du=await import('./src/detran762-ui.js'),X=await import('./src/exchange762.js'),xu=await import('./src/systems/bank/exchange-ui.js'),C=await import('./src/systems/collections/collection-ui.js'),Em=await import('./src/empire.js');
        const s=E.newGame('Teste operação');Object.assign(s,{ownerUid:'test',tutorialComplete:true,cash:1e9,capacity:30,level:100,uiRole:'admin'});D.advanceDetran762(s);E.buyCar(s,'v1');const trip=s.transportTrips[0],transport=tu.transportPage(s);tr.advanceTransport(s,trip.arrival);D.advanceDetran762(s,trip.arrival);
        const round=X.round762();s.market762Round=round;s.market762View={bank:{round,qty:67,available:33,price:400000,dividend:1000,revenue:500000}};
        const app=document.querySelector('#app');const outputs=[transport,du.detranPage762(s),xu.exchangePanel762(s,100),C.collectionPage766(s,Em.empireState(s))],checks=[];
        for(const html of outputs){app.innerHTML='<main class="content" style="max-width:100%;padding:8px">'+html+'</main>';checks.push(document.documentElement.scrollWidth-innerWidth);}
        app.innerHTML='<main class="content">'+outputs[2]+'</main>';
        const range=app.querySelector('[data-share-range766]');range.value='3';xu.syncShareOrder766(range);
        return {checks,qty:app.querySelector('[data-share-quantity766]').value,total:app.querySelector('[data-share-total766]').textContent,detran:outputs[1].includes('Pátio de chegada'),transport:outputs[0].includes('Mercado → Detran')};
      }""")
      assert max(features['checks'])<=2 and features['qty']=='3' and '1.200.000' in features['total'] and features['detran'] and features['transport'],(w,features)
      bank=page.evaluate("""async()=>{const E=await import('./src/engine.js'),U=await import('./src/empire-ui.js'),X=await import('./src/exchange762.js'),L=await import('./src/systems/bank/lottery767.js');const s=E.newGame('Banco 44K');Object.assign(s,{tutorialComplete:true,level:100,uiRole:'admin',ownerUid:'fixture',cash:1e9,bills:100000});const round=X.round762(),c=X.newCompany762('bank',round,2);X.tradeCompany762(c,'fixture',s,{op:'buy',quantity:67});s.market762Round=round;s.market762View={bank:X.exchangeQuote762(c,'fixture',s)};const w=L.drawWindow767('cash'),d=L.newDraw767(w);L.lotteryBuy767(d,s,'fixture');s.lottery767View={[d.id]:d};const app=document.querySelector('#app'),checks=[];for(const tab of ['overview','bills','exchange','credit','lottery','insurance']){app.innerHTML='<main class="content" style="max-width:100%;padding:8px">'+U.empirePage(s,'bank',[],{uid:'fixture'},tab,{})+'</main>';checks.push({tab,overflow:document.documentElement.scrollWidth-innerWidth,count:app.querySelectorAll('.bank-tabs767 button').length});}return checks;}""")
      assert all(b['overflow']<=2 and b['count']==0 for b in bank),(w,bank)
      admin769=page.evaluate("""async()=>{const E=await import('./src/engine.js'),B=await import('./src/beta-ui.js');const s=E.newGame('Admin');const a={target:'fixture',state:s,players:[{uid:'fixture',name:'Admin'}]};const result=[];for(const tab of ['accounts','timers','cycles','milestones','operations','deliveries']){document.querySelector('#app').innerHTML='<main class="content" style="max-width:100%;padding:8px">'+B.adminPage(s,'admin',a,{},tab)+'</main>';result.push({tab,overflow:document.documentElement.scrollWidth-innerWidth,groups:document.querySelectorAll('.admin-menu-group769').length,active:!!document.querySelector('.admin-menu769 [aria-current="page"]')});}return result;}""")
      assert all(a['overflow']<=2 and a['groups']==4 and a['active'] for a in admin769),(w,admin769)
      # A complete exchange terminal and the separate notice at all breakpoints.
      identity=page.evaluate("""async()=>{const E=await import('./src/engine.js'),U=await import('./src/empire-ui.js'),X=await import('./src/exchange762.js'),L=await import('./src/systems/bank/lottery767.js'),N=await import('./src/systems/bank/lottery-notice.js');const s=E.newGame('Garagem 44K');const now=Date.parse('2027-01-05T17:30:00-03:00');Object.assign(s,{tutorialComplete:true,level:100,uiRole:'admin',ownerUid:'fixture',cash:1e9});const r=X.round762(),view={};for(const id of X.companyIds762){const c=X.newCompany762(id,r,2);if(id==='bank')X.tradeCompany762(c,'fixture',s,{op:'buy',quantity:34});view[id]=X.exchangeQuote762(c,'fixture',s);}s.market762Round=r;s.market762View=view;document.querySelector('#app').innerHTML='<main class="content" style="max-width:100%;padding:8px">'+U.empirePage(s,'bank',[],{uid:'fixture'},'exchange',{})+'</main>';const cards=[...document.querySelectorAll('.exchange-company766')],original=document.querySelector('#lottery-notice-root');original.id='lottery-notice-original';const pop=document.createElement('div');pop.id='lottery-notice-root';document.body.append(pop);const d=L.newDraw767(L.drawWindow767('vehicle',now));s.lottery767View={[d.id]:d};pop.innerHTML=N.lotteryNoticeMarkup768(N.lotteryNoticeData768(s,{},now),now);const rect=pop.firstChild.getBoundingClientRect();return {cards:cards.length,icons:document.querySelectorAll('.exchange-emblem768').length,overflow:Math.max(document.documentElement.scrollWidth-innerWidth,...cards.map(c=>c.scrollWidth-c.clientWidth)),noticeOverflow:pop.firstChild.scrollWidth-pop.firstChild.clientWidth,left:rect.left,right:rect.right,top:rect.top,bottom:rect.bottom,width:innerWidth,height:innerHeight,model:!!pop.querySelector('[data-model-image]')};}""")
      assert identity['cards']==7 and identity['icons']==7 and identity['model'] and identity['overflow']<=2 and identity['noticeOverflow']<=2,(w,identity)
      assert identity['left']>=0 and identity['right']<=identity['width']+1 and identity['top']>=0 and identity['bottom']<=identity['height']+1,(w,identity)
      colors=page.evaluate("""()=>['.bank-header767 h1','.exchange-metric768 small','.exchange-qty768','.exchange-qty768 input'].map(selector=>getComputedStyle(document.querySelector(selector)).color.match(/\d+/g).slice(0,3).map(Number).reduce((a,b)=>a+b,0))""")
      assert min(colors)>430,(w,colors)
      if os.environ.get('DECK_SCREENSHOTS') and w in [1440,390]:
        page.wait_for_timeout(380)
        page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'lottery-notice-{w}.png'))
      page.evaluate("document.querySelector('#lottery-notice-root').remove();document.querySelector('#lottery-notice-original').id='lottery-notice-root'")
      if os.environ.get('DECK_SCREENSHOTS') and w in [1440,390]:
        page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'exchange-{w}.png'))
      for screen in ['sales','chat','market','stock','auctions','store','rank','events','club','rewards','profile','favorites','admin','progression','garage','bank','collection','pilot','salvage','investigation','exhibitions','empirestaff','magnate','updates','expansion70','contracts71','barn71','barnlots71','workshop']:
        result=page.evaluate('''async page => {
          const v=await import('./src/views.js'), b=await import('./src/beta-ui.js'), e=await import('./src/engine.js'), em=await import('./src/empire-ui.js');
          const s=e.newGame('Concessionária teste');s.tutorialComplete=true;const q=await import('./src/quota743.js');q.setQuotaUsed743(s,'physical:sale',14,Date.now());q.setQuotaUsed743(s,'physical:purchase',13,Date.now());
          const unit=s.inventory[0];s.proposals.unshift({id:'fixture-pref',name:'Eduardo Guimarães',style:'flexível',type:'sell',modelId:unit.modelId,desiredModelId:unit.modelId,exactBonus:8,unitId:unit.id,target:50000,floor:40000,ceiling:65000,condition:unit.condition,defaultRisk:5});
          s.uiRole='admin';s.vipUntil=Date.now()+86400000;s.vip=true;const u={uid:'fixture',email:'fixture@example.test'};
          const expansion=await import('./src/expansion70-ui.js');
          const co=await import('./src/contracts71-ui.js'), barn=await import('./src/barn71-ui.js');
          const workshop=await import('./src/workshop761-ui.js');const screens={workshop:()=>workshop.workshopPage761(s,s.inventory[0].id),contracts71:()=>co.contractsPage(s),barn71:()=>barn.barnExplorePage(s),barnlots71:()=>barn.barnLotsPage(s),expansion70:()=>expansion.expansion70Page(s,[],u.uid),updates:()=>v.updatesPage(),sales:()=>v.sales(s)+b.broadcastPanel({},s),chat:()=>v.chats(s,null,'real')+b.socialReal(s,{},u),market:()=>v.market(s,'regular','Todas','',1,false,{unified770:true},innerWidth<=720?8:12),stock:()=>v.market(s,'stock:all','Todas','',1,false,{unified770:true},8,innerWidth<=720?8:24),auctions:()=>v.auctions(s,'active',false,{},1,innerWidth<=720?8:12,true)+b.sharedAuctions(s,{},u),store:()=>v.store(s,'overview'),rank:()=>v.ranking(s,[],'all',u),events:()=>v.events(s,{}),club:()=>v.club(s,'all','admin'),rewards:()=>v.rewards(s,1),profile:()=>v.profile(s,u,'overview','Todas'),favorites:()=>b.favoritesPage(s),admin:()=>b.adminPage(s,'admin',{players:[],state:s,target:'fixture'},{}),progression:()=>v.progressionPage(s),garage:()=>v.vipGarage(s)};
          document.querySelector('#app').innerHTML=v.shell(s,page,screens[page]?screens[page]():em.empirePage(s,page,[],u),'firebase',u,'','admin');
          return {width:document.documentElement.scrollWidth-innerWidth,heading:!!document.querySelector('main.content h1')||page==='auctions'&&!!document.querySelector('.hud-navigation770 .context-title758 b')};
        }''',screen)
        assert result['heading'],(screen,w,result)
        assert result['width']<=2,(screen,w,result)
        # Both editions use the same screen DOM; exercise the scoped theme, including narrow viewports.
        if screen in ['sales','market','stock','admin','profile','store','events']:
          result756=page.evaluate("""async screen=>{
            const t=await import('./src/telemetry756.js');
            document.documentElement.dataset.edition756='telemetry';
            const sidebar=document.querySelector('.sidebar');t.organizeSidebar756(sidebar,screen);
            const open=sidebar.querySelectorAll('[data-group-toggle756][aria-expanded="true"]').length;
            const count=sidebar.querySelectorAll('.nav-item[data-page]').length;
            t.toggleGroup756(sidebar,'admin');
            const after=sidebar.querySelectorAll('[data-group-toggle756][aria-expanded="true"]').length;
            return {open,after,count,width:document.documentElement.scrollWidth-innerWidth,background:getComputedStyle(document.querySelector('.workspace')).backgroundColor};
          }""",screen)
          assert result756['open']==1 and result756['after']<=1 and result756['count']>=11,(screen,w,result756)
          assert result756['width']<=2,(screen,w,result756)
          assert result756['background']=='rgb(6, 11, 20)',result756
          # Rebuild the traditional fixture before the existing interactions below.
          page.evaluate("""()=>{document.documentElement.dataset.edition756='traditional';
          const nav=document.querySelector('.sidebar nav');const items=[...nav.querySelectorAll('.nav-item[data-page]')];const studio=nav.querySelector('.studio-side-link');if(studio)document.querySelector('.side-bottom').append(studio);nav.replaceChildren(...items);
          delete nav.dataset.telemetry756;delete nav.dataset.activePage756;}""")

        if screen=='admin':
          page.get_by_text('Recursos e evolução',exact=True).click()
          assert page.get_by_label('Caixa (R$)').is_visible()
          contrast=page.locator('.admin-form input[name=cash]').evaluate('''el=>{
            const rgb=v=>v.match(/[\d.]+/g).slice(0,3).map(Number);
            const lum=v=>rgb(v).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
            const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
            const c=getComputedStyle(el),lab=getComputedStyle(el.parentElement);
            return [ratio(c.color,c.backgroundColor),ratio(lab.color,'rgb(255,255,255)')];
          }''')
          assert min(contrast)>=4.5,(w,contrast)
        if screen=='admin' and w in (1440,390):
          # Full seven-stage editor, lazy filtered vehicle picker, serialized scope.
          page.evaluate("""async()=>{const b=await import('./src/beta-ui.js'),e=await import('./src/engine.js');document.querySelector('#modal-root').innerHTML='<div class="modal-backdrop"><section class="modal"><header><h2>Teste de evento</h2></header><div class="modal-body">'+b.eventEditor742('template','template-lemans',e.newGame(),{})+'</div></section></div>';window.serialize743=()=>b.serializeEvent742(document.querySelector('.event-editor742'));}""")
          editor=page.locator('.event-editor742')
          assert editor.locator('[data-event-stage]').count()==7
          assert editor.locator('[name=scheduleMode744]').input_value()=='scheduled'
          editor.locator('[name=scheduledStart744]').fill('2027-01-02T10:00')
          editor.locator('[name=durationHours]').fill('168')
          assert '09/01/2027' in editor.locator('[data-schedule-end744]').inner_text()
          editor.locator('[name=scheduleMode744]').select_option('draft')
          assert not editor.locator('[name=scheduledStart744]').is_visible()
          editor.locator('[name=scheduleMode744]').select_option('scheduled')
          first=editor.locator('[data-event-stage]').first
          first.locator('summary').first.click()
          assert first.locator('[name=stage_0_scopeType]').input_value()=='brand'
          assert first.locator('[name=stage_0_scopeValue]').input_value()=='Peugeot'
          first.locator('[name=stage_0_scopeType]').select_option('model')
          search=first.locator('[data-goal-scope]').first.locator('.catalog-filter743 input')
          search.fill('Chevette')
          first.locator('[name=stage_0_scopeValue]').select_option('v132')
          assert page.evaluate('window.serialize743().stages[0].scope')=='model:v132'
          reward=first.locator('.campaign-reward-fields').last
          if not reward.evaluate('(el)=>el.open'):reward.locator('summary').click()
          car=reward.locator('select[name=stage_0_carId]')
          picker=car.locator('..').locator('.catalog-filter743')
          picker.locator('select').select_option('Le Mans')
          picker.locator('input').fill('499P')
          car.select_option('lemans743-499p')
          assert page.evaluate('window.serialize743().stages[0].reward.carId')=='lemans743-499p'
          assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(w,'event editor')
          page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js');const s=e.newGame();s.staff.push('buyer74');s.tutorialComplete=true;const root=document.querySelector('#modal-root');root.innerHTML='<div class="modal-backdrop"><section class="modal"><header><h2>Teste comprador</h2></header><div class="modal-body">'+v.store(s,'staff',true)+'</div></section></div>';}""")
          buyer=page.locator('[data-buyer74]')
          buyer.locator('.catalog-filter743 input').fill('Chevette')
          buyer.locator('[data-buyer-select]').select_option('v132')
          buyer.locator('[data-buyer-add]').click()
          assert buyer.locator('input[name=models]').input_value()=='v132'
          buyer.locator('[data-buyer-remove]').click()
          assert buyer.locator('input[name=models]').count()==0
          page.evaluate("document.querySelector('#modal-root').innerHTML=''")
        if screen=='sales':
          quota=page.locator('.quota744')
          assert quota.is_visible()
          sizes=quota.evaluate('''el=>{const [a,b]=el.querySelectorAll('.quota-item744');const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return {same:Math.abs(x.top-y.top)<2,side:x.right<=y.left+1,color:getComputedStyle(a.querySelector('strong')).color,overflow:el.scrollWidth-el.clientWidth}}''')
          assert sizes['same'] and sizes['side'] and sizes['overflow']<=2 and sizes['color']=='rgb(255, 255, 255)',(w,sizes)
          assert quota.locator('[data-countdown-format=short]').count()==2
          assert page.locator('.sales-goal744 .goal744-reward').is_visible()
          assert page.locator('[data-preferred-model]').is_visible()
          assert page.locator('.preference-art [data-model-image]').is_visible()
          assert page.get_by_role('button',name='Encontrar modelo',exact=False).is_visible()
          name=page.locator('#swipe-card .request-name h2').bounding_box()
          assert name['width']>80 and name['height']<100,(w,name)
          if w<=720:
            assert page.locator('.mobile-menu').is_visible()
            assert page.locator('.mobile-menu-badge').is_visible()
            assert page.locator('.mobile-menu > span').first.evaluate('e=>getComputedStyle(e).color')=='rgb(255, 255, 255)'
        if screen=='rewards':
          row=page.locator('.mission-track-row').first
          assert row.locator('.mission-free').is_visible() and row.locator('.mission-premium').is_visible()
          assert row.locator('.mission-free').bounding_box()['x'] < row.locator('.mission-milestone').bounding_box()['x'] < row.locator('.mission-premium').bounding_box()['x']
          assert row.get_by_role('button',name='Editar prêmio').count()==2
        if screen in ('market','stock','auctions'):
          d=page.locator('.beta-filters')
          assert d.count()==1 and not d.evaluate('(el)=>el.open'),(screen,w)
          assert not d.locator('[data-filter-key=query]').is_visible(),(screen,w)
          d.locator('summary').tap()
          assert d.locator('[data-filter-key=query]').is_visible(),(screen,w)
          d.locator('summary').tap()
          assert not d.locator('[data-filter-key=query]').is_visible(),(screen,w)
          if w<=390:
            page.evaluate('window.scrollTo(0,0)')
            front_card=page.locator('.vehicle-flip-card').first
            if front_card.count():
              assert front_card.bounding_box()['y']<page.viewport_size['height']*.65,(screen,w,front_card.bounding_box())
        if screen=='market':
          front=page.locator('[data-flip-control="open"]').first
          front.locator(".vehicle-info").tap()
          card=page.locator('.vehicle-flip-card.is-flipped').first
          assert card.is_visible()
          card.locator('[data-flip-control="expand"]').tap()
          assert card.locator('[data-spec-full]').is_visible()
          card.locator('[data-flip-control="close"]').tap()
          assert page.locator('.vehicle-flip-card.is-flipped').count()==0
          # Deck sobreposto, não uma lista/carrossel com todos os cards lado a lado.
          page.evaluate("""async()=>{const {variantInfo}=await import('./src/vehicle-cards.js'),{getItem}=await import('./src/catalog.js'),{newGame}=await import('./src/engine.js'),{mountVariantDeck}=await import('./src/variant-deck.js');const s=newGame();s.tutorialComplete=true;const root=document.querySelector('#modal-root');root.innerHTML='<div class="modal-backdrop"><section class="modal"><header><h2>Showroom · Uno Way</h2><button class="close">×</button></header><div class="modal-body">'+variantInfo(getItem('v1'),s)+'</div></section></div>';mountVariantDeck(root);}""")
          deck=page.locator('[data-variant-deck]')
          active=deck.locator('[data-deck-position=active]')
          assert deck.locator('[data-deck-card]').count()>=2
          assert active.get_attribute('data-deck-id')=='v1'
          page.wait_for_timeout(350)
          rect=page.evaluate("""()=>{const a=document.querySelector('[data-deck-position=active]').getBoundingClientRect(),b=document.querySelector('[data-deck-position=next]').getBoundingClientRect(),m=document.querySelector('.variant-deck-modal'),heading=document.querySelector('[data-deck-position=active] h3');return {overlap:a.right-b.left,peek:b.right-a.right,center:(a.left+a.right)/2,width:document.documentElement.scrollWidth-innerWidth,viewport:innerWidth,modalColor:getComputedStyle(m).backgroundColor,titleColor:getComputedStyle(heading).color,activeTop:a.top,activeBottom:a.bottom,height:innerHeight}}""")
          assert rect['overlap']>70 and rect['peek']>9,(w,rect)
          assert abs(rect['center']-w/2)<12 and rect['width']<=2,(w,rect)
          assert rect['modalColor']=='rgba(0, 0, 0, 0)' and rect['titleColor']=='rgb(229, 242, 255)',(w,rect)
          assert rect['activeTop']>=0 and rect['activeBottom']<rect['height'],(w,rect)
          # Gesto sobre a carta real, desktop e celular.
          box=active.locator('.deck-art').bounding_box()
          x=round(box['x']+box['width']*.68);y=round(box['y']+box['height']*.48)
          assert page.evaluate('(p)=>!!document.elementFromPoint(p[0],p[1])?.closest("[data-deck-position=active] [data-deck-front]")',[x,y]),(w,x,y)
          if w==1440:
            page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-105,y,steps=8);page.mouse.up()
          else:
            cdp=page.context.new_cdp_session(page)
            cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
            for distance in range(12,109,12):
              cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-distance,'y':y}]})
              page.wait_for_timeout(17)
            cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            cdp.detach()
          page.wait_for_function("document.querySelector('[data-deck-position=active]')?.dataset.deckId==='color73-v1'",timeout=4000)
          assert active.get_attribute('data-deck-id')=='color73-v1',(w,active.get_attribute('data-deck-id'))
          assert active.locator('[data-action=choose-color]').get_attribute('data-id')=='color73-v1'
          page.wait_for_timeout(350)
          active.locator('[data-deck-front] [data-deck-flip]').click()
          assert active.locator('[data-deck-back]').is_visible()
          assert active.locator('[data-deck-back] .vehicle-spec-grid').is_visible()
          active.locator('[data-deck-back] [data-deck-flip]').click()
          assert active.locator('[data-deck-front]').is_visible()
          deck.locator('[data-deck-step="-1"]').click()
          assert active.get_attribute('data-deck-id')=='v1'
          page.wait_for_timeout(350)
          # A carta de trás também pode ser selecionada pela parte visível.
          point=page.evaluate("""()=>{const a=document.querySelector('[data-deck-position=active]').getBoundingClientRect(),b=document.querySelector('[data-deck-position=next]').getBoundingClientRect(),y=(b.top+b.bottom)/2;for(let x=Math.ceil(a.right)+2;x<b.right-2;x++){if(document.elementFromPoint(x,y)?.closest('[data-deck-position=next]'))return [x,y];}return null;}""")
          assert point is not None,(w,'borda lateral sem alvo de clique')
          page.mouse.click(*point)
          assert active.get_attribute('data-deck-id')=='color73-v1'
          deck.locator('[data-deck-select="0"]').click()
          assert active.get_attribute('data-deck-id')=='v1'
          # O caso exato do relato: Chevette bege/azul. E uma família de 4
          # versões ainda não disponíveis, sem duplicar ou liberar compras.
          page.evaluate("""async()=>{const {variantInfo}=await import('./src/vehicle-cards.js'),{getItem}=await import('./src/catalog.js'),{newGame}=await import('./src/engine.js'),{mountVariantDeck}=await import('./src/variant-deck.js');const s=newGame();s.tutorialComplete=true;s.level=50;s.xp=1e8;window.testDeck=id=>{const root=document.querySelector('#modal-root');root.innerHTML='<div class="modal-backdrop"><section class="modal"><header><h2>Showroom · '+getItem(id).model+'</h2><button class="close">×</button></header><div class="modal-body">'+variantInfo(getItem(id),s)+'</div></section></div>';mountVariantDeck(root);};window.testDeck('v132');}""")
          if os.environ.get('DECK_SCREENSHOTS'):
            page.wait_for_timeout(400)
            page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'chevette-{w}.png'))
          page.evaluate("async()=>{const {getItem}=await import('./src/catalog.js');getItem('p64-camaro-2023-vermelho').variantVisibility='locked';window.testDeck('p64-camaro-2023');}")
          assert deck.locator('[data-deck-card]').count()==4
          assert deck.locator('[data-deck-position=prev]').count()==1 and deck.locator('[data-deck-position=next]').count()==1
          # Última versão de lançamento futuro: visível e bloqueada.
          deck.locator('[data-deck-select="3"]').click()
          assert deck.get_attribute('data-deck-active')=='3'
          assert active.locator('.deck-lock').first.is_visible()
          assert active.locator('[data-deck-front] .deck-unavailable').is_disabled()
          if os.environ.get('DECK_SCREENSHOTS'):
            page.wait_for_timeout(400)
            page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'camaro-{w}.png'))
          page.evaluate("""async()=>{const {variantInfo}=await import('./src/vehicle-cards.js'),{getItem}=await import('./src/catalog.js'),{newGame}=await import('./src/engine.js'),{mountVariantDeck}=await import('./src/variant-deck.js');const s=newGame();s.tutorialComplete=true;const u=s.inventory[0];u.staffProtected=true;const root=document.querySelector('#modal-root');root.innerHTML='<div class="modal-backdrop"><section class="modal"><header><h2>Showroom estoque</h2></header><div class="modal-body">'+variantInfo(getItem(u.modelId),s,"stock",u)+'</div></section></div>';mountVariantDeck(root);}""")
          actions=page.locator('[data-showroom-unit]')
          assert actions.locator('[data-action=protect-unit]').inner_text().startswith('🔓')
          assert actions.locator('[data-action=advertise]').is_visible()
          assert actions.locator('[data-action=real-auction]').count()==0
          assert actions.locator('[data-action=workshop-open770][data-tab=repair]').is_visible()
          assert actions.locator('[data-action=showroom-display744]').is_visible()
          actions.locator('[data-action=showroom-display744]').scroll_into_view_if_needed()
          assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(w,'showroom actions')

          if os.environ.get('DECK_SCREENSHOTS'):
            page.wait_for_timeout(400)
            page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'stock-showroom-{w}.png'))
          page.evaluate("document.querySelector('#modal-root').innerHTML=''")
      result=page.evaluate('''async()=>{const e=await import('./src/engine.js'),u=await import('./src/deal-ui.js');const s=e.newGame('Fixture'); const v=s.inventory[0];s.proposals.unshift({id:'fixture-modal',name:'Cliente preferido',type:'sell',style:'flexível',modelId:v.modelId,desiredModelId:v.modelId,exactBonus:8,unitId:v.id,condition:v.condition,target:50000,floor:40000,ceiling:65000});const c=e.acceptProposal(s,'fixture-modal');document.querySelector('#modal-root').innerHTML='<div class="modal-backdrop"><section class="modal deal-modal"><header><h2>Cliente preferido</h2></header><div class="modal-body">'+u.negotiationDesk(s,c)+'</div></section></div>';return document.querySelector('.deal-desk').scrollWidth-document.querySelector('.deal-desk').clientWidth;}''')
      assert result<=2,(w,result)
      assert page.locator('.deal-preference-note').is_visible()
      assert page.locator('[data-deal-bonus]').inner_text()!='—'
      page.evaluate("document.querySelector('#modal-root').innerHTML=''")
      # Novo modo imersivo em desktop e celulares, incluindo pedido em lote.
      rect=page.evaluate("""async()=>{const v=await import('./src/views.js'), e=await import('./src/engine.js'),{empireState}=await import('./src/empire.js');const s=e.newGame('Vendas imersivas');s.tutorialComplete=true;empireState(s).bulk={id:'fixture-bulk',models:['v11','v12','v3','v4','v5']};document.querySelector('#app').innerHTML=v.shell(s,'sales',v.sales(s,'',{immersive:true,quick:'<nav class="sales-quick752"><button class="btn primary">Contratos</button><button class="btn primary">Encomendas</button><button class="btn primary">Clientes</button></nav>'}),'firebase',{uid:'fixture',email:'fixture@example.test'},'','admin');const sheet=document.querySelector('.sales-sheet752'),r=sheet.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,viewport:innerHeight,width:innerWidth,overflow:sheet.scrollWidth-sheet.clientWidth};}""")
      assert rect['left']>=0 and rect['right']<=rect['width']+1 and rect['top']>=0 and rect['bottom']<=rect['viewport']+1 and rect['overflow']<=2,(w,rect)
      assert page.locator('.bulk-model752.owned752').count()==2
      assert page.locator('.bulk-model752.pending752').count()==3
      assert not page.locator('.sales-sheet752 .deal-swipe-controls').is_visible()
      assert page.locator('.sales-quick752 button').count()==3
      if os.environ.get('DECK_SCREENSHOTS'):
        page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'sales-immersive-{w}.png'))
      # Dedicated themed milestone board and condition builder: real responsive DOM.
      result=page.evaluate("""async()=>{const v=await import('./src/views.js'),e=await import('./src/engine.js'),m=await import('./src/milestone-ui763.js');const s=e.newGame('Marcos 44K');s.tutorialComplete=true;s.uiRole='admin';const now=Date.now(),t={id:'fixture',year:2027,index:1,from:now-1000,until:now+7*86400000,title:'5 jogadores atingiram R$ 5.000.000 de lucro total',description:'Juntos aceleramos a comunidade.',metric:'lifetimeProfit',mode:'unique',goal:5,perPlayer:5000000,minContribution:1,audience:'all',reward:{carId:'v1',carQuantity:1}};const world={system70:{milestones763:{fixture:t}}};const html=m.milestonePage(s,world,'admin',[{uid:'fixture',profit:5000000,registeredAt763:now-10000}],'fixture',now)+'<article class="panel">'+m.milestoneEditor({...t,scope:'multi:'+JSON.stringify({company:'bank'})},now)+'</article>';document.querySelector('#app').innerHTML=v.shell(s,'events',html,'firebase',{uid:'fixture'},'','admin');document.querySelector('details:has([name=filter_company])').open=true;const form=document.querySelector('[data-admin-operation=editMilestone763]');return {overflow:document.documentElement.scrollWidth-innerWidth,formOverflow:form.scrollWidth-form.clientWidth,groups:form.querySelectorAll('select[name=metric] optgroup').length,title:document.querySelector('.milestone-card764 h3').textContent};}""")
      assert result['overflow']<=2 and result['formOverflow']<=3 and result['groups']>=6 and '5.000.000' in result['title'],(w,result)
      if os.environ.get('DECK_SCREENSHOTS'): page.screenshot(path=os.path.join(os.environ['DECK_SCREENSHOTS'],f'marcos-{w}.png'))
      print(f'26 telas, marcos e modal com preferência, largura {w}px: OK')
      page.close()
    assert not errors,errors
    # Production default blocks even if Firebase SDK is unreachable.
    maintenance=browser.new_page(viewport={'width':390,'height':844})
    maintenance.route('**/src/vendor/firebase/**',lambda route:route.abort())
    maintenance.goto(os.environ.get('GAME_URL','http://127.0.0.1:8080/'),wait_until='networkidle')
    assert maintenance.get_by_role('heading',name='Em manutenção').is_visible()
    assert maintenance.get_by_role('button',name='Entrar como administrador').is_visible()
    assert not maintenance.get_by_role('button',name='Começar minha garagem',exact=False).is_visible()
    assert maintenance.evaluate('document.documentElement.scrollWidth <= innerWidth+2')
    maintenance.close()
    # PWA: versão atual, cache estático e cache de arte, sem autenticar em produção.
    pwa=browser.new_page(viewport={'width':390,'height':844})
    pwa.route('**/src/firebase-config.js*',lambda r:r.fulfill(status=200,content_type='application/javascript',body='export const firebaseConfig={enabled:false,emulator:false};'))
    pwa.goto(os.environ.get('GAME_URL','http://127.0.0.1:8080/')+'?pwa-test=1',wait_until='domcontentloaded')
    pwa.wait_for_function("navigator.serviceWorker.controller!==null",timeout=30000)
    pwa.evaluate("async()=>{await fetch('./assets/logo.svg');}")
    cache_version=json.loads((Path(__file__).resolve().parents[1]/"package.json").read_text())["version"].replace(".","")
    pwa.wait_for_function("async v=>!!(await (await caches.open('garagem44k-art-'+v)).match('./assets/logo.svg'))",arg=cache_version,timeout=15000)
    assert pwa.evaluate("async v=> (await caches.keys()).includes('garagem44k-static-'+v)",cache_version)
    browser.close()
