---
version: alpha
name: Wave To Meditate
description: Figma 파일 RhLtguEHZKRGEbKpZ8hR8V, 페이지 WFMv2에 등록된 변수(Atomic·Semantic·Layout)와 Text Style
colors:
  Palette:
    Navy:
      "600": "#0F4457"
      "700": "#12324A"
      "750": "#0C2C44"
      "800": "#102C40"
      "900": "#0A1E33"
    Teal:
      "400": "#2FD3D8"
      "500": "#19C6D1"
    Purple:
      "500": "#7C6CF0"
    Green:
      "500": "#3DDC84"
    Yellow:
      "500": "#FFF600"
    Slate:
      "50": "#EAF0F3"
      "100": "#E8EEF3"
      "200": "#D5DEE6"
      "250": "#CCD8DF"
      "300": "#C0D8E0"
      "350": "#C2CDDD"
      "500": "#7FA3B8"
      "550": "#8A99A8"
      "600": "#7C929F"
      "700": "#6B7C8C"
    Gray:
      "400": "#B9B9B9"
    White:
      Base: "#FFFFFF"
      A65: "#FFFFFFA6"
      A16: "#FFFFFF29"
      A10: "#FFFFFF1A"
    Black:
      Base: "#000000"
  Surface:
    Neutral:
      Primary: "#FFFFFF"      # Palette/White/Base
      Secondary: "#E8EEF3"    # Palette/Slate/100
      Disabled: "#CCD8DF"     # Palette/Slate/250
    Brand:
      Primary: "#19C6D1"      # Palette/Teal/500
    Glass:
      Primary: "#FFFFFF1A"    # Palette/White/A10
    Inverse:
      Primary: "#102C40"      # Palette/Navy/800
  Foreground:
    Neutral:
      Primary: "#12324A"      # Palette/Navy/700
      Secondary: "#6B7C8C"    # Palette/Slate/700
      Disabled: "#8A99A8"     # Palette/Slate/550
    Inverse:
      Primary: "#FFFFFF"      # Palette/White/Base
      Secondary: "#FFFFFFA6"  # Palette/White/A65
      Tertiary: "#C0D8E0"     # Palette/Slate/300
    Accent:
      Primary: "#7C6CF0"      # Palette/Purple/500
    Brand:
      Primary: "#19C6D1"      # Palette/Teal/500
  Icon:
    Inverse:
      Primary: "#FFFFFF"      # Palette/White/Base
      Inactive: "#7FA3B8"     # Palette/Slate/500
    Brand:
      Primary: "#2FD3D8"      # Palette/Teal/400
      Secondary: "#19C6D1"    # Palette/Teal/500
    Neutral:
      Secondary: "#7C929F"    # Palette/Slate/600
      Disabled: "#B9B9B9"     # Palette/Gray/400
  Border:
    Glass:
      Primary: "#FFFFFF29"    # Palette/White/A16
    Neutral:
      Primary: "#C2CDDD"      # Palette/Slate/350
      Secondary: "#D5DEE6"    # Palette/Slate/200
      Subtle: "#EAF0F3"       # Palette/Slate/50
    Inverse:
      Primary: "#FFFFFF"      # Palette/White/Base
  Status:
    Active:
      Primary: "#2FD3D8"      # Palette/Teal/400
    Live:
      Primary: "#3DDC84"      # Palette/Green/500
typography:
  head:
    h1:
      fontFamily: Noto Sans KR
      fontSize: 26px
      fontWeight: 400
      letterSpacing: 0em
    h2:
      fontFamily: Noto Sans KR
      fontSize: 26px
      fontWeight: 700
      letterSpacing: 0em
  title:
    t1:
      fontFamily: Noto Sans KR
      fontSize: 14px
      fontWeight: 700
      letterSpacing: 0em
  inside:
    i1:
      fontFamily: Noto Sans KR
      fontSize: 15px
      fontWeight: 700
      letterSpacing: 0em
    i2:
      fontFamily: Noto Sans KR
      fontSize: 12px
      fontWeight: 500
      letterSpacing: 0em
    i3:
      fontFamily: Noto Sans KR
      fontSize: 11px
      fontWeight: 400
      letterSpacing: 0em
    i4:
      fontFamily: Noto Sans KR
      fontSize: 16px
      fontWeight: 700
      letterSpacing: 0em
  button:
    b1:
      fontFamily: Noto Sans KR
      fontSize: 11px
      fontWeight: 400
      letterSpacing: 0em
    b2:
      fontFamily: Noto Sans KR
      fontSize: 14px
      fontWeight: 700
      letterSpacing: 0em
    b3:
      fontFamily: Noto Sans KR
      fontSize: 15px
      fontWeight: 700
      letterSpacing: 0em
spacing:
  Button:
    InsetLarge: 24px
    InsetSmall: 14px
    Gap: 4px
rounded:
  Button:
    Large: 20px
    Small: 16px
---

## Overview

Wave To Meditate는 명상 서비스입니다. 이 문서는 Figma 페이지 `WFMv2`의 세 화면(Main_v2, Page1_v2, Settings_v2)과 WButton 컴포넌트를 바탕으로, 승인된 규칙만 담습니다.

제품이 어떤 인상이어야 하는지는 아직 승인된 정의가 없어서 적지 않았습니다.

Front matter의 토큰은 Figma에 등록된 값을 그대로 옮긴 것입니다. 색은 변수 Collection `Atomic`·`Semantic`, 여백과 모서리는 `Layout`, 글꼴은 Text Style에서 가져왔습니다. 토큰 원본은 Figma이고, 값이 다르면 Figma를 기준으로 합니다.

## Colors

색은 두 층으로 나뉩니다. `Palette`(Atomic)는 값의 원천이고, `Surface`·`Foreground`·`Icon`·`Border`·`Status`(Semantic)는 그 값을 용도에 맞게 연결한 이름입니다. 이름은 `{용도}/{역할}/{변형}` 순서로 읽습니다.

- 화면과 코드에서는 Semantic 이름만 씁니다. `Palette` 값을 직접 쓰면 용도라는 의미가 사라지고, 연결을 바꿀 때 함께 바뀌지 않습니다.
- 그라데이션은 색 토큰이 아니라 Paint Style로 관리합니다. 그래서 위 `colors`에는 들어 있지 않습니다.
- 비활성 내비 아이콘은 한 가지 색(`Icon/Inverse/Inactive`)만 씁니다.
- 예정 항목의 글자와 아이콘은 Disabled 색(`Foreground/Neutral/Disabled`, `Icon/Neutral/Disabled`)으로 씁니다.

## Layout & Spacing

- 버튼 안의 여백과 간격은 화면용 여백과 이름을 따로 둡니다(`spacing.Button`). 버튼 크기 체계를 화면 레이아웃과 따로 바꿀 수 있게 하기 위해서입니다.
- 흰 카드 안쪽 좌측 여백은 21, 설정 그룹 안쪽 좌측 여백은 20입니다. 둘은 서로 다른 값이므로 섞어 쓰지 않습니다.

## Elevation & Depth

- 노란 그림자는 카드 아이콘 원 안의 인물 그래픽에만 씁니다.

## Shapes

- 흰 카드는 위쪽 두 모서리만, CardBottom 버튼은 아래쪽 두 모서리만 둥글게 합니다. 두 요소가 위아래로 이어져 한 덩어리가 되는 모양이기 때문입니다.
- 버튼 모서리는 화면용 모서리와 이름을 따로 둡니다(`rounded.Button`).

## Components

### WButton

화면의 행동을 실행하는 버튼입니다. 허용 값, 기본값, Figma ↔ 코드 대응, 확인 방법, 접근성 요구사항은 [WButton 계약](./WButton_계약.md)을 따릅니다.

언제 어떤 종류를 쓰는가
- **Main**: 화면의 핵심 행동(명상 시작, 이어하기). 한 화면에 1개를 권장합니다. 여러 개를 두면 핵심 행동이 흐려집니다.
- **Alternative**: Main과 나란히 놓는 보조 행동.
- **Outlined**: 덜 중요한 독립 행동.
- **Ghost**: 카드 안의 가벼운 행동(예: "+ 추가").

쓰는 방법
- CardBottom은 Large에서만 씁니다. 코드에서는 폭이 부모를 채웁니다.
- 비활성은 `state`로만 지정합니다. 지정 방법이 두 가지가 되면 서로 어긋나는 조합이 생기기 때문입니다.
- 모양은 Variant와 토큰으로만 바꿉니다. Figma 인스턴스에서 Variant 밖의 모양을 바꾸지 않는 것과 같은 규칙입니다.
- 라벨은 한 줄의 짧은 동사형으로 씁니다.

## Do's and Don'ts

- Do: 색은 Semantic 이름으로 씁니다.
- Don't: `Palette` 값을 화면이나 코드에 직접 쓰지 않습니다.
- Do: 버튼은 WButton으로 만들고, 모양은 Variant와 토큰으로만 바꿉니다.
- Don't: 버튼을 비활성으로 만들 때 `state` 말고 다른 방법을 쓰지 않습니다.
- Don't: Small 버튼을 CardBottom에 쓰지 않습니다.
- Don't: 한 화면에 Main 버튼을 여러 개 두지 않습니다.
- Don't: 노란 그림자를 인물 그래픽 밖에 쓰지 않습니다.
