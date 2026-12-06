import asyncio, json
from playwright.async_api import async_playwright
from PIL import Image
AXE=open('/home/claude/axe/node_modules/axe-core/axe.min.js').read()
def lum(c):
    f=lambda v:(v/255)/12.92 if v/255<=0.03928 else (((v/255)+0.055)/1.055)**2.4
    r,g,b=c[:3]; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
async def main():
    rows=[]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for path in ['/','/routine','/settings']:
            pg = await b.new_page(viewport={'width':390,'height':844})
            await pg.goto('http://localhost:4173'+path); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready')
            await pg.add_script_tag(content=AXE)
            items = await pg.evaluate("""axe.run(document,{runOnly:{type:'rule',values:['color-contrast']}}).then(r=>r.incomplete.flatMap(i=>i.nodes.map(n=>n.target.join(' '))))""")
            # 글자를 투명하게 해서 배경만 캡처
            await pg.screenshot(path='/tmp/withtext.png')
            boxes = await pg.evaluate("""(sels)=>sels.map(s=>{const e=document.querySelector(s); const b=e.getBoundingClientRect(); const c=getComputedStyle(e).color; return {s, b:[b.x,b.y,b.width,b.height], c, t:e.textContent.trim().slice(0,14)}})""", items)
            await pg.add_style_tag(content='*{color:transparent!important;-webkit-text-fill-color:transparent!important}')
            await pg.screenshot(path='/tmp/bg.png')
            bg=Image.open('/tmp/bg.png').convert('RGB')
            for bx in boxes:
                x,y,w,h=[int(v) for v in bx['b']]
                px=[bg.getpixel((min(389,max(0,xx)),min(843,max(0,yy)))) for xx in range(x,x+max(w,1),max(1,w//8)) for yy in range(y,y+max(h,1),max(1,h//4))]
                import re
                fg=[float(v) for v in re.findall(r'[\d.]+',bx['c'])]; a=fg[3] if len(fg)>3 else 1
                worst=999
                for p_ in px:
                    blended=tuple(fg[i]*a+p_[i]*(1-a) for i in range(3))
                    worst=min(worst,cr(blended,p_))
                rows.append((path,bx['t'],bx['c'],round(worst,2)))
            await pg.close()
        await b.close()
    for r in rows: print(r)
    json.dump(rows, open('/home/claude/verify/a11y_incomplete.json','w'), ensure_ascii=False)
asyncio.run(main())
