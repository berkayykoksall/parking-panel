"""Real HTTP origin, CSP and persistent storage (no test harness substitution)."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os
ROOT=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{server.server_port}'
try:
    with sync_playwright() as p:
        args={'args':['--no-sandbox','--disable-dev-shm-usage']}
        if os.environ.get('CHROMIUM_PATH'):args['executable_path']=os.environ['CHROMIUM_PATH']
        browser=p.chromium.launch(**args);page=browser.new_page(viewport={'width':1440,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        def check(label,ok):
            assert ok,label
            print('PASS',label,flush=True)
        page.goto(origin+'/app.html',timeout=10000);page.wait_for_function("typeof seedDemo32==='function'",timeout=10000)
        check('Real origin app JS loaded with CSP',page.evaluate('!demoWorkspace&&records.length===0'))
        page.evaluate("write('settings',{...settings,organization:'TEST ONLY'});write('records',[]) ")
        page.reload();check('Normal settings persist across reload',page.evaluate("settings.organization==='TEST ONLY'"))
        page.click('#demoLoad');page.wait_for_url('**/app.html?demo=1');page.wait_for_function('records.length===120')
        check('Demo seed isolated at same real origin',page.evaluate("demoWorkspace&&settings.organization!=='TEST ONLY'&&JSON.parse(localStorage.getItem('report-v2:settings')).organization==='TEST ONLY'"))
        page.reload();check('Demo records persist without duplication',page.evaluate('records.length===120'))
        page.locator('.sidebar-footer a').click();page.wait_for_url('**/app.html');check('Normal records and settings remain untouched',page.evaluate("!demoWorkspace&&records.length===0&&settings.organization==='TEST ONLY'"))
        page.evaluate("localStorage.setItem('unrelated-test','keep')")
        page.locator('[data-page="data"]').click();page.on('dialog',lambda d:d.accept());page.locator('#resetAllData').click();page.wait_for_function("typeof records !== 'undefined' && records.length===0 && localStorage.getItem('report-v2:settings')===null")
        check('Confirmed reset clears both workspaces',page.evaluate("localStorage.getItem('raporflow-demo-v32:records')===null && localStorage.getItem('unrelated-test')==='keep'"))
        page.goto(origin+'/index.html');page.click('#landingTheme');page.reload();check('Landing dark preference persists',page.evaluate("document.documentElement.dataset.theme==='dark'"))
        check('No JS errors at real origin',not errors)
        browser.close()
finally:server.shutdown();server.server_close()
