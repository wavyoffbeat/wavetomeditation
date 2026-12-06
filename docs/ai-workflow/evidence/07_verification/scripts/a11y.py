import asyncio, json
from playwright.async_api import async_playwright
AXE=open('/home/claude/axe/node_modules/axe-core/axe.min.js').read()
async def main():
    out={}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for vw,vh in [(390,844),(1280,800)]:
            for path in ['/','/routine','/settings']:
                pg = await b.new_page(viewport={'width':vw,'height':vh})
                await pg.goto('http://localhost:4173'+path); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready')
                await pg.add_script_tag(content=AXE)
                r = await pg.evaluate("""axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}).then(r=>({
                   violations: r.violations.map(v=>({id:v.id,impact:v.impact,tags:v.tags.filter(t=>t.startsWith('wcag')),n:v.nodes.length,nodes:v.nodes.map(n=>({t:n.target.join(' '),m:(n.any[0]||n.all[0]||n.none[0]||{}).message}))})),
                   passes: r.passes.length, incomplete: r.incomplete.map(i=>i.id)}))""")
                out[f'{vw}x{vh}{path}']=r; await pg.close()
        await b.close()
    json.dump(out, open('/home/claude/verify/a11y.json','w'), ensure_ascii=False, indent=1)
    for k,v in out.items():
        print(k, 'passes', v['passes'], 'violations', [(x['id'],x['impact'],x['n'],x['tags']) for x in v['violations']], 'incomplete', v['incomplete'])
    seen={}
    for v in out.values():
        for x in v['violations']:
            for n in x['nodes']: seen[(x['id'], n['t'])]=n['m']
    for (i,t),m in seen.items(): print(' -', i, t, '|', (m or '')[:110])
asyncio.run(main())
