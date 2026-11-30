from pathlib import Path
import re, os, base64
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
html=(ROOT/'index.html').read_text()
html=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>', '', html)
html=html.replace('<link rel="stylesheet" href="landing-v322.css">','<style>'+(ROOT/'landing-v322.css').read_text()+'</style>')
html=html.replace('src="favicon.svg"','src="data:image/svg+xml;base64,'+base64.b64encode((ROOT/'favicon.svg').read_bytes()).decode()+'"')
html=html.replace('<script src="landing-v322.js"></script>','<script>'+(ROOT/'landing-v322.js').read_text()+'</script>')
html=html.replace('src="docs/Operasyon-Ozeti.png"','src="data:image/png;base64,'+base64.b64encode((ROOT/'docs/Operasyon-Ozeti.png').read_bytes()).decode()+'"')
html=html.replace('src="docs/Koyu-Tema.png"','src="data:image/png;base64,'+base64.b64encode((ROOT/'docs/Koyu-Tema.png').read_bytes()).decode()+'"')
with sync_playwright() as p:
    options={'args':['--no-sandbox','--disable-dev-shm-usage']}
    if os.environ.get('CHROMIUM_PATH'):options['executable_path']=os.environ['CHROMIUM_PATH']
    b=p.chromium.launch(**options);page=b.new_page(viewport={'width':1440,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html)
    def check(name,ok):
        assert ok,name
        print('PASS',name,flush=True)
    check('Ürün tanıtım sayfası ve demo bağlantıları',page.locator('a[href="app.html"]').count()==1 and page.locator('a[href="app.html?demo=1"]').count()==3 and page.locator('h1').inner_text().startswith('Saha operasyonlarınızı'))
    check('Actual screenshot loads',page.locator('.actual-screen').evaluate('e=>e.complete && e.naturalWidth>0'))
    if os.environ.get('LANDING_SCREENSHOT'):page.screenshot(path=os.environ['LANDING_SCREENSHOT'])
    check('LinkedIn contact links safe and correct',page.locator('a[href="https://www.linkedin.com/in/berkayykoksal"][target="_blank"][rel="noopener noreferrer"]').count()==2);page.click('#landingLang');check('English contact section',page.locator('#contact h2').inner_text()=='Have a project in mind?');check('İngilizce tanıtım',page.locator('h1').inner_text().startswith('Digitise your field operations'));page.click('#landingLang')
    page.click('#landingTheme');check('Landing dark theme',page.evaluate("document.documentElement.dataset.theme==='dark'&&document.getElementById('landingTheme').getAttribute('aria-pressed')==='true'"))
    check('Dark screenshot visible',page.locator('.actual-screen-dark').is_visible() and not page.locator('.actual-screen').is_visible() and page.locator('.actual-screen-dark').evaluate('e=>e.complete&&e.naturalWidth>0'))
    for width in [390,768,1440]:
        page.set_viewport_size({'width':width,'height':900});check(f'{width}px tanıtım yatay taşma yok',page.evaluate('document.documentElement.scrollWidth<=window.innerWidth'))
    page.click('#landingTheme');check('Landing light theme restored',page.evaluate("document.documentElement.dataset.theme==='light'"))
    check('Two downloadable example PDFs',page.locator('#documents a[download]').count()==2 and all((ROOT/f).is_file() for f in ['docs/Ornek-Gorev-Raporu.pdf','docs/Ornek-Kaza-Raporu.pdf']));check('Tanıtım sayfası JS hatası yok',not errors);b.close()
