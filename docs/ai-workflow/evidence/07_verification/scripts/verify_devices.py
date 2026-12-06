"""07 검증: PC·태블릿·모바일에서 잘림·링크·입력·상태.
사용: python3 -I verify_devices.py <base_url> <out_dir>
"""
import asyncio, json, sys
from pathlib import Path
from playwright.async_api import async_playwright

BASE, OUT = sys.argv[1], Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
DEVICES = [
  # (분류, 이름, 폭, 높이, 배율, 모바일/터치)
  ('모바일', 'Galaxy S 360x740', 360, 740, 3, True),
  ('모바일', 'iPhone SE 375x667', 375, 667, 2, True),
  ('모바일', 'iPhone 14 390x844', 390, 844, 3, True),
  ('모바일', 'iPhone Pro Max 430x932', 430, 932, 3, True),
  ('모바일', '작은 폭 320x568', 320, 568, 2, True),
  ('태블릿', 'iPad 768x1024', 768, 1024, 2, True),
  ('태블릿', 'iPad 가로 1024x768', 1024, 768, 2, True),
  ('태블릿', 'iPad Pro 1024x1366', 1024, 1366, 2, True),
  ('PC', 'Laptop 1280x800', 1280, 800, 1, False),
  ('PC', 'Desktop 1440x900', 1440, 900, 1, False),
  ('PC', 'Full HD 1920x1080', 1920, 1080, 1, False),
]
PATHS = [('home', '/'), ('routine', '/routine'), ('settings', '/settings')]

LAYOUT = r'''() => {
  const o = {};
  o.hScroll = document.documentElement.scrollWidth > innerWidth;
  const vis = (e) => !e.closest('.visually-hidden,.announcer');
  o.clipped = [...document.querySelectorAll('h1,h2,p,span,time,button,a')].filter(e => vis(e)).filter(e => {
    const cs = getComputedStyle(e); return e.scrollWidth > e.clientWidth + 1 && cs.overflow !== 'visible' && cs.textOverflow !== 'ellipsis'; }).map(e => e.className || e.tagName);
  o.ellipsized = [...document.querySelectorAll('.state-tile__value,.timeline__description')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent);
  const col = document.querySelector('.app').getBoundingClientRect();
  o.outside = [...document.querySelectorAll('.app *')].filter(e => vis(e) && e.getClientRects().length).filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.left < col.left - 0.5 || b.right > col.right + 0.5); }).map(e => e.className).slice(0, 5);
  // 터치 영역
  o.small = [...document.querySelectorAll('a,button,[role=switch]')].filter(vis).map(e => { const b = e.getBoundingClientRect(); return { n: (e.getAttribute('aria-label') || e.textContent.trim()).slice(0, 12), w: Math.round(b.width), h: Math.round(b.height) }; }).filter(x => x.w < 24 || x.h < 24);
  o.under44 = [...document.querySelectorAll('a,button,[role=switch]')].filter(vis).map(e => { const b = e.getBoundingClientRect(); return { n: (e.getAttribute('aria-label') || e.textContent.trim()).slice(0, 12), w: Math.round(b.width), h: Math.round(b.height) }; }).filter(x => x.h < 44 || x.w < 44);
  window.scrollTo(0, document.documentElement.scrollHeight);
  const nav = document.querySelector('.bottom-nav').getBoundingClientRect();
  const flat = nav.top + nav.width * 40 / 390;
  const last = [...document.querySelectorAll('.card-stack, .settings-groups')].pop().getBoundingClientRect();
  o.coveredByNav = last.bottom > flat + 0.5;
  const head = document.querySelector('.status-pill, .settings-intro'), first = document.querySelector('.routine__dock, .card-stack, .settings-groups');
  o.headOverlap = head.getBoundingClientRect().bottom > first.getBoundingClientRect().top;
  o.navInView = nav.bottom <= innerHeight + 0.5 && nav.top >= 0;
  o.column = Math.round(col.width);
  window.scrollTo(0, 0);
  return o;
}'''

async def run_device(b, cat, name, w, h, dpr, mobile):
    ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, is_mobile=mobile, has_touch=mobile)
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    r = {'category': cat, 'device': name, 'size': f'{w}x{h}', 'screens': {}, 'links': {}, 'inputs': {}, 'states': {}}
    for sname, path in PATHS:
        await pg.goto(BASE + path); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready')
        r['screens'][sname] = await pg.evaluate(LAYOUT)
        if sname == 'routine' or cat != '모바일':
            await pg.screenshot(path=str(OUT / f'{name.split()[0]}_{w}x{h}_{sname}.png'))
    # ---- 링크 ----
    tap = (lambda loc: loc.tap()) if mobile else (lambda loc: loc.click())
    await pg.goto(BASE + '/'); await pg.wait_for_load_state('networkidle')
    hrefs = await pg.evaluate("[...document.querySelectorAll('.bottom-nav a')].map(a => a.getAttribute('href'))")
    seq = []
    for target, expect_h1 in [('/routine', '편안한 밤'), ('/settings', '설정'), ('/', '좋은 저녁')]:
        await tap(pg.locator(f'.bottom-nav a[href="{target}"]')); await pg.wait_for_timeout(450)
        seq.append({'to': target, 'url': await pg.evaluate('location.pathname'), 'h1ok': expect_h1 in (await pg.text_content('h1')),
                    'current': await pg.evaluate("document.querySelector('[aria-current=page]')?.getAttribute('href')"),
                    'title': await pg.title()})
    await pg.go_back(); await pg.wait_for_timeout(400); back = await pg.evaluate('location.pathname')
    await pg.go_forward(); await pg.wait_for_timeout(400); fwd = await pg.evaluate('location.pathname')
    await pg.goto(BASE + '/routine'); await pg.reload(); await pg.wait_for_load_state('networkidle'); reload_ok = '편안한 밤' in await pg.text_content('h1')
    await pg.goto(BASE + '/no-such-page'); await pg.wait_for_timeout(300); unknown = await pg.evaluate('location.pathname')
    r['links'] = {'hrefs': hrefs, 'sequence': seq, 'back': back, 'forward': fwd, 'reloadRoutine': reload_ok, 'unknownTo': unknown}
    # ---- 입력 ----
    await pg.goto(BASE + '/settings'); await pg.wait_for_load_state('networkidle')
    sw = pg.locator('[role=switch]')
    before = [await sw.nth(i).get_attribute('aria-checked') for i in range(3)]
    for i in range(3): await tap(sw.nth(i))
    after_tap = [await sw.nth(i).get_attribute('aria-checked') for i in range(3)]
    colors = await pg.evaluate("[...document.querySelectorAll('[role=switch]')].map(s => getComputedStyle(s).backgroundColor)")
    knob = await pg.evaluate("[...document.querySelectorAll('.switch__knob')].map(k => Math.round(k.getBoundingClientRect().left - k.parentElement.getBoundingClientRect().left))")
    await tap(pg.locator('.bottom-nav a[href="/"]')); await pg.wait_for_timeout(400); await tap(pg.locator('.bottom-nav a[href="/settings"]')); await pg.wait_for_timeout(400)
    kept = [await sw.nth(i).get_attribute('aria-checked') for i in range(3)]
    ann = {}
    await tap(pg.locator('.settings-row__button').first); await pg.wait_for_timeout(150); ann['settingsRow'] = await pg.text_content('.announcer')
    await tap(pg.locator('.app-header__bell')); await pg.wait_for_timeout(150); ann['bell'] = await pg.text_content('.announcer')
    await pg.goto(BASE + '/routine'); await pg.wait_for_load_state('networkidle')
    await tap(pg.locator('.card__aside-action .wbutton')); await pg.wait_for_timeout(150); ann['ghostAdd'] = await pg.text_content('.announcer')
    await tap(pg.locator('.card-stack > .wbutton')); await pg.wait_for_timeout(150); ann['ctaRoutine'] = await pg.text_content('.announcer')
    r['inputs'] = {'switchBefore': before, 'switchAfterTap': after_tap, 'switchColors': colors, 'knobLeft': knob, 'keptAfterNav': kept, 'announce': ann}
    # ---- 상태 (활성 탭, 포커스 표시, 커서) ----
    if not mobile:
        await pg.goto(BASE + '/settings'); await pg.wait_for_load_state('networkidle')
        focus = []
        for _ in range(11):
            await pg.keyboard.press('Tab')
            focus.append(await pg.evaluate('''() => { const e = document.activeElement; const cs = getComputedStyle(e);
              return { n: (e.getAttribute('aria-label') || e.textContent.trim()).slice(0, 10), role: e.getAttribute('role') || e.tagName,
                       visible: e.matches(':focus-visible') && (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0), outline: cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor }; }'''))
        r['states']['keyboardFocus'] = focus
        await pg.keyboard.press('Shift+Tab'); await pg.keyboard.press('Shift+Tab')
        r['states']['enterOnLink'] = None
        # 키보드로 스위치·링크 실행
        await pg.goto(BASE + '/settings'); await pg.wait_for_load_state('networkidle')
        s0 = pg.locator('[role=switch]').nth(0); await s0.focus(); await pg.keyboard.press('Enter'); e1 = await s0.get_attribute('aria-checked')
        await pg.keyboard.press('Space'); e2 = await s0.get_attribute('aria-checked')
        await pg.locator('.bottom-nav a[href="/routine"]').focus(); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        r['states']['keyboardActivate'] = {'switchEnter': e1, 'switchSpace': e2, 'linkEnterUrl': await pg.evaluate('location.pathname'),
                                           'focusAfterNav': await pg.evaluate('document.activeElement.tagName')}
        r['states']['cursor'] = await pg.evaluate("[...document.querySelectorAll('a,button')].map(e => getComputedStyle(e).cursor).filter((v,i,a)=>a.indexOf(v)===i)")
    for sname, path in PATHS:
        await pg.goto(BASE + path); await pg.wait_for_load_state('networkidle')
        r['states'][sname] = await pg.evaluate('''() => ({ current: [...document.querySelectorAll('[aria-current=page]')].map(a => a.getAttribute('href')),
          dots: document.querySelectorAll('.bottom-nav__dot').length, visibleLabels: [...document.querySelectorAll('.bottom-nav__label:not(.visually-hidden)')].map(l => l.textContent),
          activeColor: getComputedStyle(document.querySelector('.bottom-nav__link[data-active=true]')).color, mesh: !!document.querySelector('.hero__mesh') })''')
    r['errors'] = errs
    await ctx.close()
    return r

def judge(d):
    issues = []
    for s, v in d['screens'].items():
        for k in ('hScroll', 'coveredByNav', 'headOverlap'):
            if v[k]: issues.append(f'{s}:{k}')
        if v['clipped']: issues.append(f'{s}:clipped {v["clipped"]}')
        if v['outside']: issues.append(f'{s}:outside {v["outside"]}')
        if v['small']: issues.append(f'{s}:target<24 {v["small"]}')
        if not v['navInView']: issues.append(f'{s}:nav not in view')
    L = d['links']
    if [x['url'] for x in L['sequence']] != ['/routine', '/settings', '/'] or not all(x['h1ok'] for x in L['sequence']) or [x['current'] for x in L['sequence']] != ['/routine', '/settings', '/']: issues.append('links:sequence')
    if L['back'] != '/settings' or L['forward'] != '/' or not L['reloadRoutine'] or L['unknownTo'] != '/': issues.append(f'links:history {L["back"]},{L["forward"]},{L["reloadRoutine"]},{L["unknownTo"]}')
    I = d['inputs']
    if I['switchBefore'] != ['true', 'true', 'false'] or I['switchAfterTap'] != ['false', 'false', 'true'] or I['keptAfterNav'] != I['switchAfterTap']: issues.append('inputs:switch')
    if not all('준비 중' in (v or '') for v in I['announce'].values()): issues.append(f'inputs:announce {I["announce"]}')
    for s in ('home', 'routine', 'settings'):
        st = d['states'][s]
        if st['dots'] != 1 or len(st['current']) != 1 or len(st['visibleLabels']) != 1: issues.append(f'states:{s}')
    if d['errors']: issues.append(f'errors {d["errors"]}')
    return issues

async def main():
    out = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for dev in DEVICES:
            r = await run_device(b, *dev); r['issues'] = judge(r); out.append(r)
            print(r['category'], r['device'], 'column', r['screens']['home']['column'], 'issues:', r['issues'] or 'none',
                  '| <44:', sorted({x['n'] for s in r['screens'].values() for x in s['under44']}),
                  '| ellipsis:', sorted({t for s in r['screens'].values() for t in s['ellipsized']}))
        await b.close()
    (OUT / 'devices.json').write_text(json.dumps(out, ensure_ascii=False, indent=1))
    pc = next(r for r in out if r['category'] == 'PC')
    print('keyboard focus:', [(f['n'], f['role'], f['visible']) for f in pc['states']['keyboardFocus']])
    print('keyboard activate:', pc['states']['keyboardActivate'], 'cursor:', pc['states']['cursor'])
    print('mobile inputs sample:', out[2]['inputs'])

asyncio.run(main())
