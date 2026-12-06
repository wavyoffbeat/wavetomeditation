"""07 검증: 동일 해상도 픽셀 비교 + 위치·크기·간격·폰트·컬러·이미지·컴포넌트 속성 대조.
사용: python3 -I verify_visual.py <base_url> <out_dir>
"""
import asyncio, json, sys
from pathlib import Path
from PIL import Image, ImageChops
from playwright.async_api import async_playwright

BASE, OUT = sys.argv[1], Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)
FIG = Path('/home/claude/verify/figma')

# ---- 기대값 (Figma get_metadata / get_design_context, 390x844 절대 좌표) ----
# kind: box = 요소 상자, text = 글자 상자(Range), 값: (x, y, w, h), None은 확인 안 함
SPEC = {
 'home': [
  ('헤더 서비스 이름', 'text', '.app-header__brand', 0, (52, 54, None, 18)),
  ('헤더 로고 그래픽(SVG 상자)', 'box', '.app-header__logo', 0, (21, 49, 28, 33)),
  ('헤더 종 아이콘', 'box', '.app-header__bell svg', 0, (344, 54, 22, 22)),
  ('인사말 1줄', 'text', 'h1 > span', 0, (24, 100, None, 31)),
  ('인사말 2줄', 'text', 'h1 > span', 1, (24, 136, None, 31)),
  ('상태 필', 'box', '.status-pill', 0, (24, 190, 172, 30)),
  ('상태 필 점', 'box', '.status-pill__dot', 0, (37, 201.5, 7, 7)),
  ('카드', 'box', '.card', 0, (24, 486, 342, 104)),
  ('카드 라벨 점', 'box', '.card__label-dot', 0, (45, 505, 6, 6)),
  ('카드 라벨', 'text', '.card__label', 0, (58, 500, None, 14)),
  ('카드 보조문구(오른쪽 끝)', 'right', '.card__meta', 0, (346, 500, None, 14)),
  ('카드 아이콘 원', 'box', '.figure-badge', 0, (45, 532, 40, 40)),
  ('카드 인물(SVG 상자)', 'box', '.figure-badge__figure', 0, (50, 538, 30, 35)),
  ('카드 제목', 'text', '.featured-session__title', 0, (99, 532, None, 18)),
  ('카드 보조문구', 'text', '.featured-session__description', 0, (99, 556, None, 14)),
  ('CTA 버튼', 'box', '.card-stack > .wbutton', 0, (24, 590, 342, 50)),
  ('배경 숲', 'box', '.hero__forest', 0, (0, 0, 390, 480)),
  ('Breath Mesh', 'box', '.hero__mesh', 0, (0, 344, 390, 124)),
  ('Fade', 'box', '.hero__fade', 0, (0, 350, 390, 130)),
  ('하단 내비', 'box', '.bottom-nav', 0, (0, 694, 390, 150)),
  ('내비 루틴 아이콘', 'box', '.bottom-nav__item[data-tab="routine"] .bottom-nav__icon', 0, (40, 772, 24, 24)),
  ('내비 홈 아이콘', 'box', '.bottom-nav__item[data-tab="home"] .bottom-nav__icon', 0, (183, 744, 24, 24)),
  ('내비 설정 아이콘', 'box', '.bottom-nav__item[data-tab="settings"] .bottom-nav__icon', 0, (326, 772, 24, 24)),
  ('내비 활성 점', 'box', '.bottom-nav__dot', 0, (192, 731, 6, 6)),
  ('내비 라벨(가운데 x)', 'center', '.bottom-nav__label:not(.visually-hidden)', 0, (195, 772, None, 13)),
 ],
 'routine': [
  ('인사말 1줄', 'text', 'h1 > span', 0, (24, 100, None, 31)),
  ('인사말 2줄', 'text', 'h1 > span', 1, (24, 136, None, 31)),
  ('상태 필', 'box', '.status-pill', 0, (24, 190, 174, 30)),
  ('타일 1', 'box', '.state-tile', 0, (24, 380, 106, 80)),
  ('타일 2', 'box', '.state-tile', 1, (142, 380, 106, 80)),
  ('타일 3', 'box', '.state-tile', 2, (260, 380, 106, 80)),
  ('타일 1 아이콘', 'box', '.state-tile__icon', 0, (38, 392, 20, 20)),
  ('타일 1 라벨', 'text', '.state-tile__label', 0, (38, 418, None, 13)),
  ('타일 1 값', 'text', '.state-tile__value', 0, (38, 434, None, 18)),
  ('카드', 'box', '.card', 0, (24, 472, 342, 146)),
  ('추가 아이콘', 'box', '.card__aside-action .wbutton__icon', 0, (305, 488, 14, 14)),
  ('추가 글자', 'text', '.card__aside-action .wbutton__label', 0, (323, 486, None, 14)),
  ('단계1 아이콘 원', 'box', '.timeline__item:nth-child(1) .figure-badge', 0, (45, 514, 40, 40)),
  ('단계1 제목', 'text', '.timeline__item:nth-child(1) .timeline__title', 0, (99, 515, None, 18)),
  ('Live dot', 'box', '.timeline__live-dot', 0, (164, 519, 10, 10)),
  ('단계1 보조문구', 'text', '.timeline__item:nth-child(1) .timeline__description', 0, (99, 537, None, 14)),
  ('단계1 시각(오른쪽 끝)', 'right', '.timeline__item:nth-child(1) .timeline__time', 0, (346, 524, None, 14)),
  ('단계2 아이콘 원', 'box', '.timeline__icon-upcoming', 0, (45, 568, 40, 40)),
  ('단계2 달 아이콘', 'box', '.timeline__icon-upcoming svg', 0, (55, 578, 20, 20)),
  ('단계2 제목', 'text', '.timeline__item:nth-child(2) .timeline__title', 0, (99, 569, None, 18)),
  ('단계2 보조문구', 'text', '.timeline__item:nth-child(2) .timeline__description', 0, (99, 591, None, 14)),
  ('단계2 시각(오른쪽 끝)', 'right', '.timeline__item:nth-child(2) .timeline__time', 0, (346, 578, None, 14)),
  ('CTA 버튼', 'box', '.card-stack > .wbutton', 0, (24, 618, 342, 50)),
  ('Breath Mesh', 'box', '.hero__mesh', 0, (0, 262, 390, 124)),
  ('내비 활성 점', 'box', '.bottom-nav__dot', 0, (49, 759, 6, 6)),
  ('내비 라벨(가운데 x)', 'center', '.bottom-nav__label:not(.visually-hidden)', 0, (52, 800, None, 13)),
 ],
 'settings': [
  ('설정 제목', 'text', 'h1', 0, (24, 100, None, 31)),
  ('설정 소개문구', 'text', '.settings-intro__description', 0, (24, 141, None, 14)),
  ('그룹 1', 'box', '.settings-group', 0, (24, 179, 342, 143)),
  ('그룹 2', 'box', '.settings-group', 1, (24, 334, 342, 184)),
  ('그룹 3', 'box', '.settings-group', 2, (24, 530, 342, 127)),
  ('그룹 1 라벨', 'text', '.settings-group__label', 0, (44, 195, None, 14)),
  ('명상 알림 행', 'box', '.settings-row', 0, (44, 209, 302, 60)),
  ('알림 시간 행(구분선 포함)', 'box', '.settings-row', 1, (44, 269, 302, 45)),
  ('명상 알림 스위치', 'box', '[role="switch"]', 0, (286, 225, 60, 28)),
  ('호흡 가이드 스위치', 'box', '[role="switch"]', 1, (286, 423, 60, 28)),
  ('햅틱 피드백 스위치', 'box', '[role="switch"]', 2, (286, 472, 60, 28)),
  ('알림 시간 화살표', 'box', '.settings-row__arrow', 0, (332, 285, 14, 14)),
  ('알림 시간 값(오른쪽 끝)', 'right', '.settings-row__value', 0, (322, 285, None, 14)),
  ('명상 알림 제목', 'text', '.settings-row__title', 0, (44, 221.5, None, 18)),
  ('명상 알림 설명', 'text', '.settings-row__description', 0, (44, 243.5, None, 13)),
  ('내비 활성 점', 'box', '.bottom-nav__dot', 0, (335, 759, 6, 6)),
  ('내비 라벨(가운데 x)', 'center', '.bottom-nav__label:not(.visually-hidden)', 0, (338, 800, None, 13)),
 ],
}

# 글꼴: (이름, 선택자, 크기, 굵기) — Figma Text Style
FONTS = {
 'home': [('서비스 이름 inside/i1', '.app-header__brand', 15, 700), ('인사말 1줄 head/h1', 'h1 > span', 26, 400),
          ('인사말 2줄 head/h2', 'h1 > span:nth-child(2)', 26, 700), ('상태 필 inside/i2', '.status-pill', 12, 500),
          ('카드 라벨 inside/i2', '.card__label', 12, 500), ('카드 보조 inside/i2', '.card__meta', 12, 500),
          ('카드 제목 inside/i1', '.featured-session__title', 15, 700), ('카드 설명 inside/i2', '.featured-session__description', 12, 500),
          ('CTA button/b3', '.card-stack > .wbutton .wbutton__label', 15, 700), ('내비 라벨 inside/i3', '.bottom-nav__label:not(.visually-hidden)', 11, 400)],
 'routine': [('타일 라벨 inside/i3', '.state-tile__label', 11, 400), ('타일 값 inside/i1', '.state-tile__value', 15, 700),
             ('추가 inside/i2', '.card__aside-action .wbutton__label', 12, 500), ('단계 제목 inside/i1', '.timeline__title', 15, 700),
             ('단계 설명 inside/i2', '.timeline__description', 12, 500), ('시각 inside/i2', '.timeline__time', 12, 500)],
 'settings': [('설정 제목 head/h2', 'h1', 26, 700), ('소개 inside/i2', '.settings-intro__description', 12, 500),
              ('그룹 라벨 inside/i2', '.settings-group__label', 12, 500), ('행 제목 inside/i1', '.settings-row__title', 15, 700),
              ('행 설명 inside/i3', '.settings-row__description', 11, 400), ('행 값 inside/i2', '.settings-row__value', 12, 500)],
}

# 색: (이름, 선택자, CSS 속성, 기대 rgba) — Figma 변수(design context)
W = (255, 255, 255, 1)
COLORS = {
 'home': [('서비스 이름 Foreground/Inverse/Primary', '.app-header__brand', 'color', W),
          ('종 아이콘 Icon/Inverse/Primary', '.app-header__bell', 'color', W),
          ('필 배경 Surface/Glass/Primary', '.status-pill', 'background-color', (255, 255, 255, 0.1)),
          ('필 테두리 Border/Glass/Primary', '.status-pill', 'border-top-color', (255, 255, 255, 0.16)),
          ('필 점 Status/Active/Primary', '.status-pill__dot', 'background-color', (47, 211, 216, 1)),
          ('카드 배경 Surface/Neutral/Primary', '.card', 'background-color', W),
          ('카드 라벨 Foreground/Accent/Primary', '.card__label', 'color', (124, 108, 240, 1)),
          ('라벨 점', '.card__label-dot', 'background-color', (124, 108, 240, 1)),
          ('카드 보조 Foreground/Neutral/Secondary', '.card__meta', 'color', (107, 124, 140, 1)),
          ('카드 제목 Foreground/Neutral/Primary', '.featured-session__title', 'color', (18, 50, 74, 1)),
          ('CTA 배경 Surface/Brand/Primary', '.card-stack > .wbutton', 'background-color', (25, 198, 209, 1)),
          ('CTA 글자 Foreground/Inverse/Primary', '.card-stack > .wbutton', 'color', W),
          ('내비 활성 아이콘 Icon/Brand/Primary', '.bottom-nav__item[data-tab="home"] .bottom-nav__link', 'color', (47, 211, 216, 1)),
          ('내비 비활성 아이콘 Icon/Inverse/Inactive', '.bottom-nav__item[data-tab="routine"] .bottom-nav__link', 'color', (127, 163, 184, 1)),
          ('내비 점 Status/Active/Primary', '.bottom-nav__dot', 'background-color', (47, 211, 216, 1)),
          ('내비 라벨', '.bottom-nav__label:not(.visually-hidden)', 'color', W)],
 'routine': [('타일 배경', '.state-tile', 'background-color', (255, 255, 255, 0.1)),
             ('타일 아이콘 Icon/Brand/Primary', '.state-tile__icon', 'color', (47, 211, 216, 1)),
             ('타일 라벨 Foreground/Inverse/Secondary', '.state-tile__label', 'color', (255, 255, 255, 0.65)),
             ('추가 Foreground/Brand/Primary', '.card__aside-action .wbutton', 'color', (25, 198, 209, 1)),
             ('추가 아이콘 Icon/Brand/Secondary', '.card__aside-action .wbutton__icon', 'color', (25, 198, 209, 1)),
             ('Live dot Status/Live/Primary', '.timeline__live-dot', 'background-color', (61, 220, 132, 1)),
             ('Live dot 테두리 Border/Inverse/Primary', '.timeline__live-dot', 'border-top-color', W),
             ('진행 시각 Foreground/Neutral/Primary', '.timeline__item:nth-child(1) .timeline__time', 'color', (18, 50, 74, 1)),
             ('예정 제목 Foreground/Neutral/Disabled', '.timeline__item:nth-child(2) .timeline__title', 'color', (138, 153, 168, 1)),
             ('예정 아이콘 Icon/Neutral/Disabled', '.timeline__icon-upcoming', 'color', (185, 185, 185, 1)),
             ('예정 원 Surface/Neutral/Secondary', '.timeline__icon-upcoming', 'background-color', (232, 238, 243, 1))],
 'settings': [('소개 Foreground/Inverse/Tertiary', '.settings-intro__description', 'color', (192, 216, 224, 1)),
              ('그룹 배경', '.settings-group', 'background-color', W),
              ('그룹 라벨', '.settings-group__label', 'color', (124, 108, 240, 1)),
              ('행 제목', '.settings-row__title', 'color', (18, 50, 74, 1)),
              ('행 설명', '.settings-row__description', 'color', (107, 124, 140, 1)),
              ('구분선 Border/Neutral/Subtle', '.settings-row + .settings-row', 'border-top-color', (234, 240, 243, 1)),
              ('화살표 Icon/Neutral/Secondary', '.settings-row__arrow', 'color', (124, 146, 159, 1)),
              ('스위치 On Surface/Brand/Primary', '[role="switch"][aria-checked="true"]', 'background-color', (25, 198, 209, 1)),
              ('스위치 Off Surface/Neutral/Disabled', '[role="switch"][aria-checked="false"]', 'background-color', (204, 216, 223, 1)),
              ('스위치 테두리 (대응표 → Border/Neutral/Primary)', '[role="switch"]', 'border-top-color', (194, 205, 221, 1)),
              ('손잡이 Surface/Neutral/Primary', '.switch__knob', 'background-color', W)],
}

# 모양: 모서리·그림자 (문자열 포함 여부)
SHAPES = {
 'home': [('카드 모서리 위쪽만 20', '.card', 'border-radius', '20px 20px 0px 0px'),
          ('CTA 모서리 아래쪽만 20', '.card-stack > .wbutton', 'border-radius', '0px 0px 20px 20px'),
          ('CTA 그림자 y6 blur20 Teal 40%', '.card-stack > .wbutton', 'box-shadow', 'rgba(25, 198, 209, 0.4) 0px 6px 20px 0px'),
          ('필 모서리 16', '.status-pill', 'border-radius', '16px'),
          ('필 배경 흐림', '.status-pill', 'backdrop-filter', 'blur(5px)'),
          ('화면 배경 그라데이션 Navy 600→750→900', 'body', 'background-image', 'linear-gradient(rgb(15, 68, 87) 0%, rgb(12, 44, 68) 55%, rgb(10, 30, 51) 100%)'),
          ('Fade 그라데이션', '.hero__fade', 'background-image', 'rgb(12, 44, 68)'),
          ('아이콘 원 그라데이션 Teal/400→Purple/500', '.figure-badge', 'background-image', 'linear-gradient(rgb(47, 211, 216), rgb(124, 108, 240))')],
 'routine': [('타일 모서리 16', '.state-tile', 'border-radius', '16px')],
 'settings': [('그룹 모서리 20', '.settings-group', 'border-radius', '20px'),
              ('손잡이 그림자 y1 blur3 22%', '.switch__knob', 'box-shadow', 'rgba(0, 0, 0, 0.22) 0px 1px 3px 0px'),
              ('스위치 모서리 9999', '[role="switch"]', 'border-radius', '9999px')],
}

JS = r'''
([spec, fonts, colors, shapes]) => {
  const q = (s, i) => document.querySelectorAll(s)[i];
  const textRect = (el) => { const r = document.createRange(); const ns = [];
    const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 3 && c.textContent.trim()) ns.push(c); else if (c.nodeType === 1 && !c.classList.contains('visually-hidden')) walk(c); } };
    walk(el); if (!ns.length) return null; r.setStart(ns[0], 0); const last = ns[ns.length - 1]; r.setEnd(last, last.textContent.length);
    const rs = [...r.getClientRects()].filter(x => x.width > 0);
    const x = Math.min(...rs.map(a => a.x)), y = Math.min(...rs.map(a => a.y)), rr = Math.max(...rs.map(a => a.right)), b = Math.max(...rs.map(a => a.bottom));
    return { x, y, w: rr - x, h: b - y }; };
  const out = { pos: [], font: [], color: [], shape: [] };
  for (const [name, kind, sel, i, exp] of spec) {
    const el = q(sel, i); if (!el) { out.pos.push({ name, missing: true, sel }); continue; }
    const bb = el.getBoundingClientRect();
    let r; if (kind === 'box') { r = { x: bb.x, y: bb.y, w: bb.width, h: bb.height }; }
    else { const t = textRect(el); const cs = getComputedStyle(el);
      const lh = parseFloat(cs.lineHeight); const padT = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth);
      r = { x: t.x, y: bb.y + padT, w: t.w, h: lh }; }
    let got = { ...r };
    if (kind === 'right') got = { x: r.x + r.w, y: r.y, w: r.w, h: r.h };
    if (kind === 'center') got = { x: r.x + r.w / 2, y: r.y, w: r.w, h: r.h };
    out.pos.push({ name, kind, exp, got: [got.x, got.y, got.w, got.h].map(v => Math.round(v * 10) / 10) });
  }
  for (const [name, sel, size, weight] of fonts) {
    const el = document.querySelector(sel); if (!el) { out.font.push({ name, missing: true }); continue; }
    const cs = getComputedStyle(el);
    out.font.push({ name, exp: [size, weight], got: [parseFloat(cs.fontSize), parseInt(cs.fontWeight)], family: cs.fontFamily, lh: cs.lineHeight, ls: cs.letterSpacing });
  }
  for (const [name, sel, prop, exp] of colors) {
    const el = document.querySelector(sel); if (!el) { out.color.push({ name, missing: true, sel }); continue; }
    out.color.push({ name, prop, exp, got: getComputedStyle(el).getPropertyValue(prop) });
  }
  for (const [name, sel, prop, exp] of shapes) {
    const el = document.querySelector(sel); if (!el) { out.shape.push({ name, missing: true }); continue; }
    out.shape.push({ name, prop, exp, got: getComputedStyle(el).getPropertyValue(prop) });
  }
  out.fontsLoaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight).filter((v, i, a) => a.indexOf(v) === i);
  out.images = [...document.images].map(im => ({ src: im.getAttribute('src'), ok: im.complete && im.naturalWidth > 0, nat: [im.naturalWidth, im.naturalHeight], box: [Math.round(im.getBoundingClientRect().width), Math.round(im.getBoundingClientRect().height)], alt: im.getAttribute('alt') }));
  out.inlineSvg = document.querySelectorAll('svg').length;
  out.remoteUrls = [...document.querySelectorAll('[src],[href]')].map(e => e.getAttribute('src') || e.getAttribute('href')).filter(u => /figma\.com|^https?:/.test(u));
  out.components = { wbuttons: [...document.querySelectorAll('.wbutton')].map(b => [b.dataset.type, b.dataset.size, b.dataset.placement, b.dataset.state, b.textContent.trim()]),
                     switches: document.querySelectorAll('[role=switch]').length, oldButton: document.querySelectorAll('[class*="Primary-CardBottom"]').length };
  return out;
}'''

def norm_color_text(s):
    import re
    def rep(m):
        v = [float(x) for x in m.group(1).split()]; a = float(m.group(2)) if m.group(2) else 1
        return 'rgba(%d, %d, %d, %g)' % (round(v[0]*255), round(v[1]*255), round(v[2]*255), a)
    return re.sub(r'color\(srgb ([\d. ]+?)(?: / ([\d.]+))?\)', rep, s)

def rgba(s):
    import re
    s = norm_color_text(s)
    nums = [float(x) for x in re.findall(r'[\d.]+', s)]
    if len(nums) == 3: nums.append(1.0)
    return tuple(nums[:4])

HUG = {'상태 필'}  # 글자 길이에 맞춰 폭이 정해지는 요소

def judge_pos(exp, got, name=''):
    worst = 0; hug_ok = False
    for i, (e, g) in enumerate(zip(exp, got)):
        if e is None: continue
        d = abs(e - g)
        if i == 2 and name in HUG and d > 1 and d / e <= 0.02: hug_ok = True; continue
        worst = max(worst, d)
    st = 'PASS' if worst <= 1 else 'WARNING' if worst <= 2 else 'FAIL'
    if hug_ok and st == 'PASS': st = 'WARNING'
    return st, round(worst, 1)

def pixel_compare(name, web_png, fig_png):
    a = Image.open(fig_png).convert('RGB'); b = Image.open(web_png).convert('RGB')
    if a.size != b.size: return {'screen': name, 'error': f'size {a.size} vs {b.size}'}
    d = ImageChops.difference(a, b)
    px = d.load(); W_, H_ = d.size; big = 0; total = 0
    heat = Image.new('L', d.size)
    hp = heat.load()
    for y in range(H_):
        for x in range(W_):
            m = max(px[x, y]); total += m
            if m > 40: big += 1; hp[x, y] = 255
            else: hp[x, y] = m * 3
    heat.save(OUT / f'diff_{name}.png')
    # 시각 확인용: Figma | 웹 | 차이
    sheet = Image.new('RGB', (W_ * 3 + 20, H_), 'white'); sheet.paste(a, (0, 0)); sheet.paste(b, (W_ + 10, 0)); sheet.paste(heat.convert('RGB'), (2 * W_ + 20, 0))
    sheet.save(OUT / f'compare_{name}.png')
    return {'screen': name, 'pixels': W_ * H_, 'diffOver40Pct': round(100 * big / (W_ * H_), 2), 'meanDiff': round(total / (W_ * H_), 2)}

async def main():
    res = {'screens': {}, 'pixel': [], 'wbutton': None}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for name, path in [('home', '/'), ('routine', '/routine'), ('settings', '/settings')]:
            ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1)
            pg = await ctx.new_page(); errs = []
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(BASE + path); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
            web = OUT / f'web_{name}.png'; await pg.screenshot(path=str(web))
            r = await pg.evaluate(JS, [SPEC[name], FONTS[name], COLORS[name], SHAPES[name]])
            r['consoleErrors'] = errs
            for it in r['pos']:
                if it.get('missing'): it['status'] = 'FAIL'; continue
                it['status'], it['worst'] = judge_pos(it['exp'], it['got'], it['name'])
            for it in r['font']:
                if it.get('missing'): it['status'] = 'FAIL'; continue
                it['status'] = 'PASS' if it['exp'] == it['got'] and 'Noto Sans KR' in it['family'] else 'FAIL'
            for it in r['color']:
                if it.get('missing'): it['status'] = 'FAIL'; continue
                g = rgba(it['got']); e = tuple(it['exp'])
                it['status'] = 'PASS' if all(abs(x - y) < (0.01 if i == 3 else 0.5) for i, (x, y) in enumerate(zip(e, g))) else 'FAIL'
            for it in r['shape']:
                if it.get('missing'): it['status'] = 'FAIL'; continue
                it['got'] = norm_color_text(it['got']); it['status'] = 'PASS' if it['exp'] in it['got'] else 'FAIL'
            res['screens'][name] = r
            res['pixel'].append(pixel_compare(name, web, FIG / f'{name}.png'))
            await ctx.close()
        # WButton 세트
        ctx = await b.new_context(viewport={'width': 781, 'height': 744}, device_scale_factor=1); pg = await ctx.new_page()
        await pg.goto('http://localhost:5174/wbutton.html'); await pg.wait_for_load_state('networkidle'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=str(OUT / 'web_wbutton_set.png'), clip={'x': 0, 'y': 0, 'width': 781, 'height': 744})
        sizes = await pg.evaluate('''() => [...document.querySelectorAll('[data-v]')].map(d => { const b = d.querySelector('button').getBoundingClientRect();
            return { v: d.dataset.v, exp: [+d.dataset.x, +d.dataset.y, +d.dataset.w, d.dataset.v.includes('Small') ? 32 : 50], got: [b.x, b.y, b.width, b.height].map(v => Math.round(v*10)/10) } })''')
        for s in sizes: s['status'], s['worst'] = judge_pos(s['exp'], s['got'])
        res['wbutton'] = {'sizes': sizes, 'pixel': pixel_compare('wbutton_set', OUT / 'web_wbutton_set.png', FIG / 'wbutton_set.png')}
        await ctx.close(); await b.close()
    (OUT / 'visual.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
    # 요약 출력
    for n, r in res['screens'].items():
        for k in ('pos', 'font', 'color', 'shape'):
            st = [i['status'] for i in r[k]]
            print(n, k, {s: st.count(s) for s in set(st)})
            for i in r[k]:
                if i['status'] != 'PASS': print('   ', i['status'], i['name'], i.get('exp'), i.get('got'), i.get('worst', ''))
        print(n, 'fonts', r['fontsLoaded'], 'imgs', [(im['src'].split('/')[-1][:20], im['ok'], im['box']) for im in r['images']], 'svg', r['inlineSvg'], 'remote', r['remoteUrls'], 'comp', r['components'], 'errors', r['consoleErrors'])
    print('pixel', res['pixel'])
    st = [s['status'] for s in res['wbutton']['sizes']]; print('wbutton sizes', {s: st.count(s) for s in set(st)})
    for s in res['wbutton']['sizes']:
        if s['status'] != 'PASS': print('   ', s)
    print('wbutton pixel', res['wbutton']['pixel'])

asyncio.run(main())
