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
        a.locator('.sales900').wait_for()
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
        assert buy.get_attribute("data-loading751") is None
        assert buy.evaluate("el=>getComputedStyle(el).animationName")== "none"
        a.evaluate('window.__releaseBuy()')
        a.wait_for_function('''async()=>{const {storage}=await import('./src/storage.js');return storage.state?.purchases>=1&&storage.state?.inventory.some(u=>u.modelId==='color73-v1'&&u.color==='Branco')}''',timeout=60000)
        assert 'Aguarde a operação anterior' not in a.locator('#toast').inner_text()
        a.evaluate("window.__releaseSync()")
        # Fixture controlada apenas no emulador: dois exemplares para testar a mesa local.
        unit_id=a.evaluate("""async()=>{const {storage:t}=await import('./src/storage.js'),{adminOffer900}=await import('./src/systems/sales/motor900.js');
          const ref=t.d.doc(t.db,'players',t.user.uid),snap=await t.d.getDoc(ref),s=snap.data().state;
          const u=s.inventory[0],npc=adminOffer900(s,{modelId:u.modelId,profile:'pragmatico',vip:'false',rounds:5});
          npc.id='browser-preferred';await t.d.updateDoc(ref,{state:s});return u.id;
        }""")
        a.reload(wait_until='domcontentloaded')
        a.locator('main.content').wait_for(timeout=60000)
        assert not a.get_by_role('dialog',name='Campanhas e próximas estreias').count(), 'Campanhas reapareceram no mesmo login após reload'
        a.locator('#swipe-card[data-id=browser-preferred]').wait_for(timeout=15000)
        a.evaluate("""async()=>{const {storage}=await import('./src/storage.js');await storage.queue;const original=storage.command.bind(storage);window.saleCommands=[];storage.command=(cmd,args)=>{if(['accept','selectUnit','negotiate'].includes(cmd))window.saleCommands.push(cmd);return original(cmd,args)}}""")
        card=a.locator('#swipe-card .identity-main901 h2')
        card.scroll_into_view_if_needed()
        box=card.bounding_box();x=box['x']+box['width']*.3;y=box['y']+box['height']*.5
        a.mouse.move(x,y);a.mouse.down();a.mouse.move(x+140,y,steps=12);a.mouse.up()
        desk=a.locator('.deal-desk901')
        desk.wait_for(timeout=20000)
        assert a.evaluate("window.saleCommands.length===0")
        options=desk.locator('[data-action=deal-unit]')
        assert options.count()>=2
        original=desk.locator('[data-action=deal-unit][aria-pressed=true]').get_attribute('data-unit')
        other=desk.locator('[data-action=deal-unit][aria-pressed=false]').first
        other.click()
        assert a.evaluate("window.saleCommands.length===0")
        assert desk.locator('[data-action=deal-unit][aria-pressed=true]').get_attribute('data-unit')!=original
        desk.locator(f'[data-action=deal-unit][data-unit="{original}"]').click()
        unit_id=original
        assert a.evaluate("window.saleCommands.length===0")
        assert desk.get_by_text('Pré-fechamento',exact=True).is_visible()
        assert desk.get_by_text('Taxa Detran',exact=False).is_visible()
        amount=desk.locator('[data-deal-input]')
        start=int(amount.input_value())
        chance=int(desk.locator('[data-deal-chance]').inner_text().rstrip('%'))
        desk.locator('[data-action=deal-preset][data-delta="5000"]').click()
        assert int(amount.input_value())==start+5000
        assert int(desk.locator('[data-deal-chance]').inner_text().rstrip('%'))<=chance
        desk.locator('[data-action=deal-preset][data-delta="-5000"]').click()
        assert int(amount.input_value())==start
        desk.locator('[data-probability-slider]').evaluate("(el)=>{el.value='52';el.dispatchEvent(new Event('input',{bubbles:true}));}")
        adjusted=int(desk.locator('[data-deal-chance]').inner_text().rstrip('%'))
        assert abs(adjusted-52)<=2
        amount.fill(f"{start:,}".replace(',','.'))
        assert int(desk.locator('[data-deal-chance]').inner_text().rstrip('%'))==chance
        assert a.evaluate("window.saleCommands.length===0")
        desk.get_by_role('button',name='Confirmar venda',exact=True).click()
        a.wait_for_function("""async id=>{const {storage}=await import('./src/storage.js');return storage.state?.chat.some(c=>c.id==='browser-preferred'&&c.status==='done')&&!storage.state.inventory.some(u=>u.id===id)}""",arg=unit_id,timeout=60000)
        assert a.evaluate("JSON.stringify(window.saleCommands)==='[\"negotiate\"]'")
        b=context(390,844)
        b.get_by_role('button',name='Já tenho uma conta').click(timeout=60000)
        b.locator('[name=email]').fill(email);b.locator('[name=password]').fill(password)
        b.locator('#auth-form [type=submit]').tap()
        b.locator('main.content').wait_for(timeout=60000)
        if b.get_by_role('dialog',name='Campanhas e próximas estreias').count(): b.get_by_role('button',name='Continuar jogando').tap()
        b.wait_for_function('''async()=>{const {storage}=await import('./src/storage.js');return storage.state?.purchases>=1}''',timeout=60000)
        b.wait_for_function('''async()=>{const {storage}=await import('./src/storage.js');return storage.state?.chat.some(c=>c.id==='browser-preferred'&&c.status==='done')}''',timeout=60000)
        assert b.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        # Rota Marketplace no HUD móvel, sem dispensar uma proposta.
        b.locator('.sales900').wait_for()
        before=b.evaluate("async()=>{const {storage}=await import('./src/storage.js');return storage.state.proposals[0]?.id}")
        b.locator('.hud-navigation770 [data-page=chat]').tap()
        b.locator('#app .workspace[data-screen=chat]').wait_for(timeout=5000)
        assert b.evaluate("async()=>{const {storage}=await import('./src/storage.js');return storage.state.proposals[0]?.id}")==before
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
        b.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const original=storage.command.bind(storage);window.__workshop=document.querySelector('.workshop-page761');storage.command=(cmd,args)=>cmd==='localBatch802'?new Promise(resolve=>{window.__releaseTune=()=>resolve(original(cmd,args));}):original(cmd,args);}""")
        part=workshop.locator('[data-action=workshop-start761][data-stage="1"]:not([data-parts])')
        part.tap()
        b.wait_for_function("typeof window.__releaseTune==='function'")
        assert part.is_disabled() and part.get_attribute('aria-busy')=='true'
        assert part.get_attribute("data-loading751") is None
        assert part.evaluate("el=>getComputedStyle(el).animationName")== "none"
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
                status=cockpit.locator('#operation-status808')
                status.wait_for(state='visible')
                assert 'Operações na fila' in status.inner_text() or 'Confirmando operações' in status.inner_text()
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
        # Seed a modern buyer for the in-place local desk in cockpit mode.
        b.evaluate("""async()=>{const {storage}=await import('./src/storage.js');const {adminOffer900}=await import('./src/systems/sales/motor900.js');await storage.queue;const ref=storage.doc('players',storage.user.uid),snap=await storage.d.getDoc(ref),state=snap.data().state;state.cash=Math.max(state.cash,1000000);const p=adminOffer900(state,{modelId:state.inventory[0].modelId,profile:'pragmatico',vip:'false'});p.id='inline760';await storage.d.updateDoc(ref,{state});}""")
        b.reload(wait_until='domcontentloaded')
        b.locator('#swipe-card[data-id=inline760]').wait_for(timeout=60000)
        b.locator('.cockpit758 [data-action=accept][data-id=inline760]').first.click()
        b.locator('.cockpit-negotiation760 [data-deal-id=inline760]').wait_for(timeout=30000)
        assert b.locator('#modal-root .deal-desk901').count()==0
        assert b.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        b.locator('[data-action=deal-back760]').click()
        assert b.locator('.cockpit-negotiation760').count()==0
        assert not errors,errors
        browser.close()
        print('OK: cadastro pela UI, compra de variante de cor, venda com preferência, slider 90→52%, login móvel na mesma conta, reload e progresso em nuvem emulada.')
finally:
    server.terminate();server.wait()
