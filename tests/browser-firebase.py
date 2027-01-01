"""Teste de ponta a ponta da interface com SDK real e emuladores.
Executar via firebase emulators:exec (projeto demo). O config de produção
é interceptado antes da primeira importação, sem mudar o arquivo publicado."""
import os,re,time,subprocess,sys,json,urllib.request
from playwright.sync_api import sync_playwright
for k in ['FIRESTORE_EMULATOR_HOST','FIREBASE_AUTH_EMULATOR_HOST']:
    assert re.fullmatch(r'(127\.0\.0\.1|localhost):\d+',os.environ.get(k,'')),f'{k}: emulador local obrigatório'
config='export const firebaseConfig={enabled:true,emulator:true,projectId:"demo-garagem44k",apiKey:"demo-key",authDomain:"demo-garagem44k.firebaseapp.com",appId:"1:123:web:test"};'
server=subprocess.Popen([sys.executable,'-m','http.server','8878'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
        errors=[]
        def context(width,height):
            c=browser.new_context(viewport={'width':width,'height':height},has_touch=width<600)
            c.route(re.compile(r'/src/firebase-config\.js(?:\?.*)?$'),lambda r:r.fulfill(status=200,content_type='application/javascript',body=config))
            page=c.new_page()
            page.on('pageerror',lambda err:errors.append(str(err)))
            page.goto('http://127.0.0.1:8878/',wait_until='domcontentloaded')
            return page
        world_url='http://'+os.environ['FIRESTORE_EMULATOR_HOST']+'/v1/projects/demo-garagem44k/databases/(default)/documents/world/current'
        fixture=json.dumps({'fields':{'theme':{'mapValue':{'fields':{'edition757':{'stringValue':'traditional'}}}}}}).encode()
        with urllib.request.urlopen(urllib.request.Request(world_url+'?updateMask.fieldPaths=theme',data=fixture,headers={'Authorization':'Bearer owner','Content-Type':'application/json'},method='PATCH'),timeout=10) as response: assert response.status==200
        email='browser-'+str(int(time.time()*1000))+'@example.test';password='testPassword123'
        a=context(1440,900)
        a.get_by_role('button',name='Começar minha garagem').click(timeout=60000)
        for _ in range(2):a.get_by_role('button',name='Continuar →').click()
        a.get_by_role('button',name='Abrir minha concessionária').click()
        a.get_by_role('button',name='Pular',exact=True).click()
        a.get_by_role('button',name='Confirmar',exact=True).click()
        a.get_by_role('button',name='Criar conta',exact=True).click()
        a.locator('[name=name]').fill('Garagem Browser')
        a.locator('[name=email]').fill(email);a.locator('[name=password]').fill(password)
        a.locator('#auth-form [type=submit]').click()
        try:a.locator('main.content').wait_for(timeout=20000)
        except Exception:
            print(a.locator('body').inner_text(),flush=True);raise
        if a.get_by_role('dialog',name='Campanhas e próximas estreias').count(): a.get_by_role('button',name='Continuar jogando').click()
        a.get_by_role('dialog',name='Central de vendas imersiva').wait_for()
        assert not a.locator('.sales-sheet752 .deal-swipe-controls').is_visible()
        a.keyboard.press('Escape')
        assert a.locator('.sales-sheet752').count()==0
        assert a.locator('.workspace[data-screen=sales]').count()==1
        a.locator('[data-action=nav][data-page=market]').first.click()
        a.locator('[data-filter-scope=market] > summary').click()
        a.locator('[data-filter-key=query]').fill('Uno Way')
        a.locator('.filter-form button[type=submit]').click()
        assert not a.locator('[data-filter-scope=market]').evaluate('(el) => el.open')
        a.locator('[data-vehicle-key="market:v1"] [data-flip-control=open]').click()
        a.locator('#modal-root [data-variant-deck]').wait_for()
        # 7.3: a compra de um modelo com duas cores exige escolher a pintura.
        # Verifique ambas as opções e compre a nova variante, preservando a
        # prova de que a seleção chega corretamente ao Firestore.
        a.locator('#modal-root [data-action=choose-color][data-id="v1"]').wait_for(timeout=15000)
        a.locator('#modal-root [data-deck-step="1"]').click()
        assert a.locator('#modal-root [data-deck-position=active]').get_attribute('data-deck-id')=='color73-v1'
        a.locator('#modal-root [data-deck-position=active] [data-action=choose-color][data-id="color73-v1"]').click()
        a.locator('#modal-root .purchase-summary').wait_for()
        assert 'Cor: Branco' in a.locator('#modal-root .purchase-summary').inner_text()
        assert a.locator('#modal-root [data-action=execute-buy]').get_attribute('data-id')=='color73-v1'
        # Simula uma sincronização demorada no PIXEL da interface: o clique de compra
        # tem de chegar ao Firestore antes de liberarmos a tarefa de fundo.
        a.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const original=storage.command.bind(storage);storage.command=(cmd,args)=>cmd==='sync'?new Promise(resolve=>{window.__releaseSync=()=>resolve(original(cmd,args));}):original(cmd,args);window.dispatchEvent(new Event('online'));}""")
        a.wait_for_function("typeof window.__releaseSync==='function'",timeout=10000)
        # A controlled network wait proves feedback occurs before the transaction.
        a.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const original=storage.command.bind(storage);storage.command=(cmd,args)=>cmd==='buy'?new Promise(resolve=>{window.__releaseBuy=()=>resolve(original(cmd,args));}):original(cmd,args);}""")
        buy=a.locator('#modal-root [data-action=execute-buy]')
        buy.click()
        a.wait_for_function("typeof window.__releaseBuy==='function'")
        assert buy.is_disabled() and buy.get_attribute('aria-busy')=='true'
        a.wait_for_function("document.querySelector('#modal-root [data-action=execute-buy]')?.dataset.loading751!==undefined")
        assert buy.get_attribute('data-loading-label751')==buy.inner_text().strip()
        a.evaluate('window.__releaseBuy()')
        a.wait_for_function('''async()=>{const {storage}=await import('./src/storage.js');return storage.state?.purchases>=1&&storage.state?.inventory.some(u=>u.modelId==='color73-v1'&&u.color==='Branco')}''',timeout=60000)
        assert 'Aguarde a operação anterior' not in a.locator('#toast').inner_text()
        a.evaluate("window.__releaseSync()")
        # Fixture controlada apenas no emulador: cliente com preferência e uma unidade real.
        unit_id=a.evaluate("""async()=>{const {storage:t}=await import('./src/storage.js'), {getItem}=await import('./src/catalog.js');
          const ref=t.d.doc(t.db,'players',t.user.uid), snap=await t.d.getDoc(ref), s=snap.data().state;
          const u=s.inventory.find(v=>v.modelId==='v1')||s.inventory[0],target=Math.round(getItem(u.modelId).price*u.condition/100);
          const npc={id:'browser-preferred',name:'Cliente de teste',type:'sell',style:'flexível',defaultRisk:0,modelId:u.modelId,desiredModelId:u.modelId,unitId:u.id,condition:u.condition,exactBonus:8,target,floor:Math.round(target*.8),ceiling:Math.round(target*1.3),created:Date.now()};
          await t.d.updateDoc(ref,{state:{...s,proposals:[npc]}});return u.id;
        }""")
        a.reload(wait_until='domcontentloaded')
        a.locator('main.content').wait_for(timeout=60000)
        assert not a.get_by_role('dialog',name='Campanhas e próximas estreias').count(), 'Campanhas reapareceram no mesmo login após reload'
        a.locator('.sales-sheet752').wait_for(timeout=15000)
        a.locator('[data-preferred-model]').wait_for(timeout=15000)
        a.keyboard.press('Escape')
        a.locator('[data-action=nav][data-page=sales]').first.click()
        a.locator('.sales-sheet752').wait_for()
        a.evaluate("async()=>{const {storage}=await import('./src/storage.js');await storage.queue}")
        card=a.locator('#swipe-card .request-name h2')
        card.scroll_into_view_if_needed()
        box=card.bounding_box();x=box['x']+box['width']*.3;y=box['y']+box['height']*.5
        a.mouse.move(x,y);a.mouse.down();a.mouse.move(x+140,y,steps=12);a.mouse.up()
        try:
            a.locator('.deal-modal').wait_for(timeout=20000)
            a.get_by_role('button',name='+ R$5 mil',exact=True).wait_for()
            from playwright.sync_api import expect
            expect(a.get_by_role('button',name='+ R$5 mil',exact=True)).to_be_enabled(timeout=20000)
        except Exception:
            print('Falha negociação:',a.locator('body').inner_text(),errors,flush=True);raise
        assert a.locator('[data-deal-chance]').inner_text()=='90%'
        assert a.locator('[data-deal-bonus]').inner_text()!='—'
        amount=a.locator('[data-deal-input]')
        start=int(amount.input_value())
        a.get_by_role('button',name='+ R$5 mil',exact=True).click()
        assert int(amount.input_value())==start+5000
        assert int(a.locator('[data-deal-chance]').inner_text().rstrip('%'))<90
        a.get_by_role('button',name='− R$5 mil',exact=True).click()
        assert int(amount.input_value())==start
        assert a.locator('[data-deal-chance]').inner_text()=='90%'
        # O controle novo de chance deve alcançar o mesmo resultado de 52%.
        a.locator('[data-probability-slider]').evaluate("(el)=>{el.value='52';el.dispatchEvent(new Event('input',{bubbles:true}));}")
        assert a.locator('[data-deal-chance]').inner_text()=='52%'
        assert int(amount.input_value())>start
        # Digitação de moeda BRL com ponto de milhar também atualiza a proposta.
        amount.fill(f"{start:,}".replace(',','.'))
        assert a.locator('[data-deal-chance]').inner_text()=='90%'
        a.get_by_role('button',name='Aceitar oferta do cliente',exact=True).click()
        a.wait_for_function("""async id=>{const {storage}=await import('./src/storage.js');return storage.state?.chat.some(c=>c.id==='browser-preferred'&&c.modelBonusReceived>0&&c.status==='done')&&!storage.state.inventory.some(u=>u.id===id)}""",arg=unit_id,timeout=60000)
        b=context(390,844)
        b.get_by_role('button',name='Já tenho uma conta').click(timeout=60000)
        b.locator('[name=email]').fill(email);b.locator('[name=password]').fill(password)
        b.locator('#auth-form [type=submit]').tap()
        b.locator('main.content').wait_for(timeout=60000)
        if b.get_by_role('dialog',name='Campanhas e próximas estreias').count(): b.get_by_role('button',name='Continuar jogando').tap()
        b.wait_for_function('''async()=>{const {storage}=await import('./src/storage.js');return storage.state?.purchases>=1}''',timeout=60000)
        b.wait_for_function('''async()=>{const {storage}=await import('./src/storage.js');return storage.state?.chat.some(c=>c.id==='browser-preferred'&&c.modelBonusReceived>0&&c.status==='done')}''',timeout=60000)
        assert b.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        # Gestos de navegação fora do cartão: não devem dispensar clientes.
        b.locator('.sales-sheet752').wait_for()
        b.locator('.sales-close752').tap()
        heading=b.locator('#app .workspace[data-screen=sales] .sales-title751 h1')
        heading.scroll_into_view_if_needed()
        # A mensagem temporária não deve interceptar a coordenada de início.
        b.locator('.broadcast-pop').first.wait_for(state='hidden',timeout=12000)
        heading.scroll_into_view_if_needed()
        r=heading.bounding_box();x=round(r['x']+r['width']*.8);y=round(r['y']+r['height']*.5)
        assert b.evaluate("p=>!!document.elementFromPoint(...p)?.closest('.sales-title751')",[x,y]),(r,x,y,b.evaluate("p=>document.elementFromPoint(...p)?.outerHTML.slice(0,200)",[x,y]))
        b.evaluate("""()=>{window.__touchDebug=[];for(const k of ['pointerdown','pointerup','pointercancel','touchstart','touchmove','touchend','touchcancel'])document.addEventListener(k,e=>window.__touchDebug.push([k,e.target?.tagName,e.touches?.[0]?.clientX??e.clientX,e.changedTouches?.[0]?.clientX]),true);}""")
        cdp=b.context.new_cdp_session(b)
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
        for dx in range(12,121,12):
            cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-dx,'y':y}]})
            b.wait_for_timeout(15)
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        try:b.locator('#app .workspace[data-screen=chat]').wait_for(timeout=5000)
        except Exception:
            print('GESTO DEBUG',b.evaluate("()=>({events:window.__touchDebug,screen:document.querySelector('.workspace')?.dataset.screen,menu:!!document.querySelector('.menu-open'),modal:!!document.querySelector('#modal-root').firstChild,target:document.elementFromPoint(150,150)?.outerHTML.slice(0,150)})"),flush=True)
            raise
        b.reload(wait_until='domcontentloaded')
        b.locator('main.content').wait_for(timeout=60000)
        if b.get_by_role('dialog',name='Campanhas e próximas estreias').count(): b.get_by_role('button',name='Continuar jogando').tap()
        # Coletar tudo via toque no painel flutuante, confirmado em armazenamento.
        b.evaluate("""async()=>{const {storage:t}=await import('./src/storage.js');await t.queue;const ref=t.doc('players',t.user.uid),snap=await t.d.getDoc(ref);await t.d.updateDoc(ref,{state:{...snap.data().state,xp:500}});}""")
        b.reload(wait_until='domcontentloaded')
        b.locator('main.content').wait_for(timeout=60000)
        if b.get_by_role('dialog',name='Campanhas e próximas estreias').count(): b.get_by_role('button',name='Continuar jogando').tap()
        if b.locator('.sales-close752').is_visible():b.locator('.sales-close752').tap()
        b.locator('button.mobile-menu').tap()
        b.locator('.sidebar .nav-item[data-page=events]').tap()
        b.locator('[data-view770=event]').select_option('missions')
        b.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const original=storage.command.bind(storage);storage.command=(cmd,args)=>cmd==='sync'?new Promise(resolve=>{window.__releaseSync=()=>resolve(original(cmd,args));}):original(cmd,args);window.dispatchEvent(new Event('online'));}""")
        b.wait_for_function("typeof window.__releaseSync==='function'",timeout=10000)
        b.locator('#app [data-op=collectAll]').tap()
        b.wait_for_function("""async()=>{const {storage}=await import('./src/storage.js');return [1,2,3,4,5].every(i=>storage.state?.claimed.includes('f'+i));}""",timeout=60000)
        b.evaluate('window.__releaseSync()')
        b.locator("#modal-root [data-action=modal-close]").first.tap()
        b.locator('button.mobile-menu').tap(); b.locator('.sidebar .nav-item[data-page=profile]').tap()
        # Real mobile tap during delayed tuning: keep the workshop and car art mounted.
        tune_id=b.evaluate("""async()=>{const {storage:t}=await import('./src/storage.js');await t.queue;const ref=t.doc('players',t.user.uid),snap=await t.d.getDoc(ref),s=snap.data().state;const {availableUnit}=await import('./src/empire.js'),{currentStage761}=await import('./src/workshop761.js');const u=s.inventory.find(v=>availableUnit(v)&&currentStage761(v)===0&&!s.chat?.some(c=>c.status==='open'&&c.unitId===v.id));if(!u)throw Error('Fixture sem veículo regularizado para preparação');s.careerFloor750=Math.max(15,s.careerFloor750||1);s.cash=Math.max(s.cash,1000000);s.tuningParts=3;s.capacity=Math.max(10,s.capacity);await t.d.updateDoc(ref,{state:s});return u.id;}""")
        b.reload(wait_until='domcontentloaded')
        b.locator('main.content').wait_for(timeout=60000)
        if b.get_by_role('dialog',name='Campanhas e próximas estreias').count(): b.get_by_role('button',name='Continuar jogando').tap()
        if b.locator('.sales-close752').is_visible():b.locator('.sales-close752').tap()
        b.locator('button.mobile-menu').tap()
        b.locator('.sidebar [data-page=store]').tap()
        b.locator(f'[data-vehicle-key="stock:{tune_id}"] [data-flip-control=open]').tap()
        b.locator(f'#modal-root [data-action=workshop-open770][data-tab=repair][data-id="{tune_id}"]').tap()
        b.locator('.hud-navigation770 [data-tab=stage]').tap()
        workshop=b.locator('.workshop-page761')
        workshop.wait_for()
        b.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const original=storage.command.bind(storage);window.__workshop=document.querySelector('.workshop-page761');storage.command=(cmd,args)=>cmd==='workshop761'?new Promise(resolve=>{window.__releaseTune=()=>resolve(original(cmd,args));}):original(cmd,args);}""")
        part=workshop.locator('[data-action=workshop-start761][data-stage="1"]:not([data-parts])')
        part.tap()
        b.wait_for_function("typeof window.__releaseTune==='function'")
        assert part.is_disabled() and part.get_attribute('aria-busy')=='true'
        b.wait_for_function("document.querySelector('[data-action=workshop-start761][data-stage=\"1\"]:not([data-parts])')?.dataset.loading751!==undefined")
        assert part.get_attribute('data-loading-label751')==part.inner_text().strip()
        b.evaluate('window.__releaseTune()')
        b.wait_for_function("""async id=>{const {storage}=await import('./src/storage.js');return storage.state?.inventory.find(u=>u.id===id)?.service?.type==='tuning761'}""",arg=tune_id,timeout=60000)
        workshop.get_by_text('Veículos em serviço',exact=True).wait_for(timeout=20000)
        assert b.evaluate("document.querySelector('.workshop-page761')===window.__workshop")
        # Painéis não substituem a tela que estava aberta.
        if a.locator('.sales-close752').is_visible():a.locator('.sales-close752').click()
        a.locator('.sidebar .nav-item[data-page=events]').click()
        a.locator('[data-view770=event]').select_option('missions')
        a.locator('#app .mission-board').wait_for()
        assert a.locator('#app .workspace').get_attribute('data-screen')=='events'
        a.locator('.sidebar .nav-item[data-page=profile]').click()
        a.locator('.sidebar [data-page=club]').click()
        a.locator('.workspace[data-screen=club]').wait_for()
        a.keyboard.press('Escape')
        assert a.locator('#panel-root .floating-panel').count()==0
        if a.locator('.sales-close752').is_visible():a.locator('.sales-close752').click()
        a.locator('.sidebar .nav-item[data-page=profile]').click(); a.locator('.hud-navigation770 [data-tab=mail]').click()
        a.locator('#app .mail-list').wait_for()
        a.keyboard.press('Escape')
        # Real authenticated admin preview, using only the already-validated local
        # emulator owner credential (never the production project or rules).
        uid=a.evaluate("""async()=>{const {storage}=await import('./src/storage.js');return storage.user.uid}""")
        url='http://'+os.environ['FIRESTORE_EMULATOR_HOST']+'/v1/projects/demo-garagem44k/databases/(default)/documents/roles/'+uid
        data=json.dumps({'fields':{'role':{'stringValue':'admin'},'banned':{'booleanValue':False}}}).encode()
        req=urllib.request.Request(url,data=data,headers={'Authorization':'Bearer owner','Content-Type':'application/json'},method='PATCH')
        with urllib.request.urlopen(req,timeout=10) as response: assert response.status==200
        a.reload(wait_until='domcontentloaded')
        a.locator('.sidebar .nav-item[data-page=admin]').wait_for(timeout=60000)
        a.wait_for_function("async()=>{const {storage}=await import('./src/storage.js');return storage.role==='admin'}",timeout=60000)
        # The original maintenance command publishes both access and appearance atomically.
        publication=a.evaluate("""async()=>{const {storage}=await import('./src/storage.js');return storage.admin({operation:'maintenance',enabled:false,appearance:'cockpit',message:'7.6.3'});}""")
        assert publication['publicStatus'] and publication['theme']['edition757']=='public'
        for cockpit in [a,b]:
            # Force a fresh notice for this test account without altering world data.
            cockpit.evaluate("""async()=>{const {storage}=await import('./src/storage.js');localStorage.removeItem('44k-lottery-notice768:'+storage.user.uid)}""")
            cockpit.reload(wait_until='domcontentloaded')
            cockpit.locator('.cockpit758').wait_for(timeout=60000)
            assert cockpit.locator('.cockpit758 .stage758').is_visible()
            assert cockpit.locator('.cockpit758 .dock757').is_visible()
            cockpit.locator('.hud-navigation770 [data-tab=clients]').click()
            assert cockpit.locator('.cockpit758 .cockpit-task758').first.is_visible()
            cockpit.locator('.hud-navigation770 [data-tab=deal]').click()
            assert cockpit.locator('.cockpit-sales758').is_visible()
            if cockpit is b: cockpit.locator('.black-hud757 .mobile-menu').click()
            assert cockpit.locator('#lottery-notice-root [data-lottery-notice768]').count()==0
            cockpit.locator('.sidebar [data-page=market]').click()
            notice=cockpit.locator('#lottery-notice-root [data-lottery-notice768]')
            notice.wait_for(timeout=15000)
            assert cockpit.locator('#modal-root').evaluate('(el)=>el.childElementCount')==0
            if cockpit is a:
                notice.get_by_role('button',name='Ir para Loteria').click()
                cockpit.locator('.lottery-card767').first.wait_for(timeout=30000)
                assert notice.count()==0
                cockpit.locator('.sidebar [data-page=market]').click()
            else:
                notice.get_by_role('button',name='Fechar notificação').click()
                assert notice.count()==0
            cockpit.locator('.content .car-grid').wait_for()
            assert cockpit.locator('.content .car-grid').count()==1
            cockpit.locator('[data-action=market-pane758][data-pane=catalog]').click()
            assert cockpit.locator('.content .car-grid').is_visible()
            cockpit.locator('[data-action=market-pane758][data-pane=showroom]').click()
            assert cockpit.locator('.showroom758').is_visible()
            if cockpit is a:
                cockpit.locator('[data-action=cockpit-focus758]').click()
                assert cockpit.locator('.focus758').count()==1
                cockpit.locator('[data-action=cockpit-focus758]').click()
                cockpit.locator('[data-action=hub758][data-group=management]').click()
                assert cockpit.locator('.hub-grid758 .hub-module758').count()==8
                assert cockpit.locator('.hub-grid758 .hub-module758').filter(has=cockpit.locator('h2',has_text='Oficina & Pintura')).count()==1
                cockpit.locator('.hub-grid758 [data-page=workshop][data-tab=stage]').click()
                cockpit.locator('.workshop-page761').wait_for()
                # Real bank navigation (authenticated admin), not injected HTML.
                cockpit.locator('.sidebar [data-page=bank]').click()
                cockpit.locator('.bank-header767').wait_for()
                assert cockpit.locator('.hud-navigation770 nav [data-page=bank]').count()==6
                assert cockpit.locator('.bank-tabs767').count()==0
                assert cockpit.locator('.bank-stats767 .panel').count()==12
                assert cockpit.locator('.bank-content767 h2',has_text='Contas a pagar').is_visible()
                for tab in ['bills','credit','insurance','exchange','lottery']:
                    cockpit.locator(f'.hud-navigation770 [data-tab={tab}]').click()
                    assert cockpit.locator('.bank-content767').is_visible()
                    assert cockpit.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
                assert cockpit.locator('.lottery-card767').count()==3
                cockpit.wait_for_function("""async()=>{const {storage}=await import('./src/storage.js');return Object.keys(storage.state?.lottery767Heads||{}).length===3}""",timeout=30000)
                # Four rapid clicks must form one purchase. Wait for the UI's
                # confirmed state before reading: the debounce intentionally
                # precedes storage.queue, so waiting on that queue alone races.
                cash_before=cockpit.evaluate("""async()=>{const {storage}=await import('./src/storage.js');await storage.queue;return (await storage.d.getDocFromServer(storage.doc('players',storage.user.uid))).data().state.cash}""")
                assert cash_before>=250000
                ticket=cockpit.locator('.lottery-card767').first.get_by_role('button',name='Comprar bilhete')
                ticket.evaluate("el=>{for(let i=0;i<4;i++)el.click();}")
                status=cockpit.locator('#purchase-status801')
                status.wait_for(state='visible')
                assert '4 item(ns)' in status.inner_text()
                status.wait_for(state='hidden',timeout=30000)
                purchase=cockpit.evaluate("""async()=>{const {storage}=await import('./src/storage.js');await storage.queue;const s=(await storage.d.getDocFromServer(storage.doc('players',storage.user.uid))).data().state;const d=s.lottery767View[s.lottery767Heads.cash];return {cash:s.cash,paid:d.paid,count:d.entries[storage.user.uid].tickets.length,receipt:s.operationReceipts.filter(r=>r.kind==='lottery767'&&r.result?.price).at(-1)?.result}}""")
                assert purchase['receipt']['price']==200000 and purchase['receipt']['count']==4 and purchase['paid']==200000 and purchase['count']==4,purchase
                assert purchase['cash']==cash_before-200000,(cash_before,purchase)
                ticket.click()
                status.wait_for(state='visible')
                status.wait_for(state='hidden',timeout=30000)
                single=cockpit.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const s=(await storage.d.getDocFromServer(storage.doc('players',storage.user.uid))).data().state;return {cash:s.cash,paid:s.lottery767View[s.lottery767Heads.cash].paid}}""")
                assert single['cash']==cash_before-250000 and single['paid']==250000,single
                cockpit.locator('.sidebar [data-page=store]').click()
                assert not cockpit.locator('main.content [data-tab=bills]').count()
            else:
                cockpit.locator('[data-action=cockpit-telemetry758]').click()
                assert cockpit.locator('.telemetry-open758 .rail757').is_visible()
                cockpit.locator('[data-action=cockpit-telemetry758]').click()
            assert cockpit.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        # Remove administrator permissions and verify that ordinary authenticated
        # players receive the identical cockpit, not the old preview gate.
        ordinary=json.dumps({'fields':{'banned':{'booleanValue':False}}}).encode()
        with urllib.request.urlopen(urllib.request.Request(url,data=ordinary,headers={'Authorization':'Bearer owner','Content-Type':'application/json'},method='PATCH'),timeout=10) as response: assert response.status==200
        b.reload(wait_until='domcontentloaded')
        b.locator('.cockpit758').wait_for(timeout=60000)
        assert b.locator('.sidebar [data-page=admin]').count()==0
        # Seed an ordinary NPC seller through the existing emulator-only fixture path;
        # real UI acceptance must open the in-place desk, never the modal.
        b.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const {getItem}=await import('./src/catalog.js');await storage.queue;const ref=storage.doc('players',storage.user.uid),snap=await storage.d.getDoc(ref),state=snap.data().state;const c=getItem('v1');state.cash=Math.max(state.cash,1000000);state.proposals=[{id:'inline760',name:'Cliente 760',style:'flexível',type:'buy',modelId:c.id,condition:100,target:c.price,offer:c.price,floor:Math.round(c.price*.8),ceiling:Math.round(c.price*1.4),created:Date.now(),expiresAt:Date.now()+600000}];await storage.d.updateDoc(ref,{state});}""")
        b.reload(wait_until='domcontentloaded')
        b.locator('#swipe-card[data-id=inline760]').wait_for(timeout=60000)
        b.locator('.cockpit758 [data-action=accept][data-id=inline760]').first.click()
        b.locator('.cockpit-negotiation760 [data-deal-id=inline760]').wait_for(timeout=30000)
        assert b.locator('#modal-root .deal-desk').count()==0
        assert b.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        b.locator('[data-action=deal-back760]').click()
        assert b.locator('.cockpit-negotiation760').count()==0
        assert not errors,errors
        browser.close()
        print('OK: cadastro pela UI, compra de variante de cor, venda com preferência, slider 90→52%, login móvel na mesma conta, reload e progresso em nuvem emulada.')
finally:
    server.terminate();server.wait()
