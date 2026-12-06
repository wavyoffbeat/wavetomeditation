import asyncio, json
from playwright.async_api import async_playwright
BASE='http://localhost:4173'
AXE=open('/home/claude/axe/node_modules/axe-core/axe.min.js').read()
SPY='''() => { window.__vt = 0; const o = document.startViewTransition?.bind(document);
  if (o) document.startViewTransition = (a) => { window.__vt++; const t = o(a);
    t.ready.then(() => { window.__anims = document.getAnimations().map(x => ({p: x.effect?.pseudoElement, d: x.effect?.getTiming().duration, n: x.animationName})) }); return t; }; }'''
async def main():
    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        # 1) 탭 이동 + 전환 + 포커스
        pg = await b.new_page(viewport={'width':390,'height':844})
        await pg.goto(BASE+'/'); await pg.wait_for_load_state('networkidle'); await pg.evaluate(SPY)
        await pg.click('a[href="/routine"]'); await pg.wait_for_timeout(500)
        res['nav'] = await pg.evaluate('''() => ({url: location.pathname, vt: window.__vt, title: document.title,
          focus: document.activeElement.tagName + ' ' + document.activeElement.textContent.slice(0,12),
          current: document.querySelector('[aria-current="page"]')?.textContent, anims: window.__anims})''')
        # 2) 키보드로 설정 이동, 스위치 전환, 다시 돌아와도 유지
        await pg.goto(BASE+'/settings'); await pg.wait_for_load_state('networkidle')
        order=[]
        for i in range(14):
            await pg.keyboard.press('Tab')
            order.append(await pg.evaluate("(()=>{const e=document.activeElement; return (e.getAttribute('role')||e.tagName)+':'+(e.getAttribute('aria-label')||e.textContent.trim().slice(0,10))})()"))
        res['tabOrderSettings']=order
        sw = pg.locator('[role=switch]').nth(2)
        await sw.focus(); await pg.keyboard.press('Space')
        res['hapticsAfterSpace'] = await sw.get_attribute('aria-checked')
        res['switchNames'] = await pg.evaluate("[...document.querySelectorAll('[role=switch]')].map(s=>document.getElementById(s.getAttribute('aria-labelledby')).textContent+'='+s.getAttribute('aria-checked'))")
        await pg.click('a[href="/"]'); await pg.wait_for_timeout(400); await pg.click('a[href="/settings"]'); await pg.wait_for_timeout(400)
        res['hapticsAfterReturn'] = await pg.locator('[role=switch]').nth(2).get_attribute('aria-checked')
        # 3) 준비 중 안내
        await pg.click('text=알림 시간'); await pg.wait_for_timeout(200)
        res['announceSettings'] = await pg.text_content('.announcer')
        await pg.click('a[href="/"]'); await pg.wait_for_timeout(400)
        await pg.click('text=명상 시작하기'); await pg.wait_for_timeout(200)
        res['announceHome'] = await pg.text_content('.announcer')
        await pg.click('[aria-label="알림"]'); await pg.wait_for_timeout(200)
        res['announceBell'] = await pg.text_content('.announcer')
        # 4) 없는 주소
        await pg.goto(BASE+'/nope'); await pg.wait_for_timeout(300); res['unknownPath'] = await pg.evaluate('location.pathname')
        await pg.close()
        # 5) 동작 줄이기
        ctx = await b.new_context(viewport={'width':390,'height':844}, reduced_motion='reduce'); pg = await ctx.new_page()
        await pg.goto(BASE+'/'); await pg.wait_for_load_state('networkidle'); await pg.evaluate(SPY)
        await pg.click('a[href="/routine"]'); await pg.wait_for_timeout(500)
        res['reducedMotion'] = await pg.evaluate('({vt: window.__vt, anims: window.__anims})'); await ctx.close()
        # 6) View Transitions 미지원
        pg = await b.new_page(viewport={'width':390,'height':844})
        await pg.add_init_script('delete Document.prototype.startViewTransition')
        await pg.goto(BASE+'/'); await pg.wait_for_load_state('networkidle')
        await pg.click('a[href="/settings"]'); await pg.wait_for_timeout(300)
        res['noVT'] = await pg.evaluate("({url: location.pathname, h1: document.querySelector('h1').textContent, supported: 'startViewTransition' in document})")
        await pg.close()
        # 7) axe 접근성 검사 (WCAG 2.2 AA)
        res['axe']={}
        for path in ['/','/routine','/settings']:
            pg = await b.new_page(viewport={'width':390,'height':844})
            await pg.goto(BASE+path); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready')
            await pg.add_script_tag(content=AXE)
            r = await pg.evaluate("axe.run(document, {runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}).then(r => r.violations.map(v => ({id:v.id, impact:v.impact, n:v.nodes.length, targets:v.nodes.slice(0,6).map(n=>n.target.join(' ')+' | '+(n.any[0]?.message||'').slice(0,90))})))")
            res['axe'][path]=r; await pg.close()
        # 8) 200% 확대 (390 화면 = CSS 195px)
        pg = await b.new_page(viewport={'width':195,'height':422})
        out=[]
        for path in ['/','/routine','/settings']:
            await pg.goto(BASE+path); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready')
            out.append(await pg.evaluate("({path: location.pathname, hScroll: document.documentElement.scrollWidth > innerWidth, sw: document.documentElement.scrollWidth})"))
            await pg.screenshot(path=f'/home/claude/shots/zoom200_{path.strip("/") or "home"}.png', full_page=False)
        res['zoom200']=out; await pg.close()
        await b.close()
    print(json.dumps(res, ensure_ascii=False, indent=1))
asyncio.run(main())
