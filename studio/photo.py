"""python3 photo.py NAME -> renders days/NAME.json (list of posts) to ../reels/NAME/<file>.png (1080x1350).
Post fields: file, bg, kicker, title, sub (optional), body, box (optional, highlighted line), note (optional), ask."""
import sys,json,os,html
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H)
name=sys.argv[1];posts=json.load(open(f'days/{name}.json'));out=f'../reels/{name}';os.makedirs(out,exist_ok=True)
F=''.join(f"@font-face{{font-family:Mukta;font-weight:{w};src:url(../assets/mukta-{s}-{w}-normal.woff2);unicode-range:{'U+0900-097F,U+200C-200D,U+25CC' if s=='devanagari' else 'U+0000-00FF,U+2000-206F,U+20B9,U+2212,U+00F7'}}}" for w in(400,600,700,800) for s in('devanagari','latin'))
def page(p):
    e=lambda k:html.escape(p.get(k,'')).replace('\n','<br>')
    return f"""<!doctype html><meta charset=utf8><style>{F}*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1350px;background:{p['bg']};color:#FFFDF6;font-family:Mukta;padding:70px 80px;position:relative}}
.top{{display:flex;justify-content:space-between;font-size:38px;font-weight:700;opacity:.9}}.k{{margin-top:70px;font-size:50px;font-weight:700;color:#FFC42E}}
h1{{font-size:{p.get('ts',96)}px;line-height:1.12;font-weight:800;margin-top:14px}}.sub{{font-size:40px;font-weight:600;opacity:.85;margin-top:12px}}
.card{{background:#FFFDF6;color:#1B1530;border-radius:34px;padding:46px 50px 40px;margin-top:50px}}.body{{font-size:{p.get('bs',58)}px;font-weight:700;line-height:1.3}}
.box{{margin-top:30px;background:#FFC42E;border-radius:22px;padding:24px 30px 16px;font-size:{p.get('xs',50)}px;font-weight:800;line-height:1.25}}.note{{margin-top:24px;font-size:34px;color:#6A6380;font-weight:600}}
.ask{{position:absolute;left:80px;right:80px;bottom:120px;font-size:50px;font-weight:800;text-align:center}}.dis{{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-size:30px;opacity:.85}}</style>
<div class=top><span>{e('tag') or 'सिकौँ'}</span><span>Trading Nepal</span></div><div class=k>{e('kicker')}</div><h1>{e('title')}</h1>{f'<div class=sub>{e("sub")}</div>' if p.get('sub') else ''}
<div class=card><div class=body>{e('body')}</div>{f'<div class=box>{e("box")}</div>' if p.get('box') else ''}{f'<div class=note>{e("note")}</div>' if p.get('note') else ''}</div>
<div class=ask>{e('ask')} 👇</div><div class=dis>शैक्षिक जानकारी मात्र, लगानी सल्लाह होइन</div>"""
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome') if os.path.exists('/usr/bin/google-chrome') else pw.chromium.launch()
    pg=b.new_page(viewport=dict(width=1080,height=1350))
    for p in posts:
        open('work/photo.html','w').write(page(p));pg.goto(f'file://{H}/work/photo.html');pg.evaluate('document.fonts.ready.then(()=>1)');pg.wait_for_timeout(300)
        over=pg.evaluate("()=>{const a=document.querySelector('.card').getBoundingClientRect().bottom,q=document.querySelector('.ask').getBoundingClientRect().top;return a>q-30}")
        if over:print('PROBLEM',p['file'],'card runs into the question: shorten text or lower sizes')
        pg.screenshot(path=f"{out}/{p['file']}.png");print('DONE',f"{out}/{p['file']}.png")
    b.close()
