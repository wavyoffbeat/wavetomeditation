---
version: alpha
name: Wave To Meditate
colors:
  # Atomic — 화면에 직접 쓰지 않는다 (Semantic을 거쳐서만 쓴다)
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
      "25": "#F1F4F8"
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
      "500": "#A2A4A7"
      "600": "#6A6E72"
    White:
      Base: "#FFFFFF"
      A65: "#FFFFFFA6"
      A16: "#FFFFFF29"
      A10: "#FFFFFF1A"
    Black:
      Base: "#000000"
  logo1: "#7FE7EA"
  # Semantic — 화면에서 쓰는 토큰
  Surface:
    Neutral:
      Primary: "#FFFFFF"     # Palette/White/Base
      Secondary: "#E8EEF3"   # Palette/Slate/100
      Tertiary: "#F1F4F8"    # Palette/Slate/25
      Strong: "#6A6E72"      # Palette/Gray/600
      Disabled: "#CCD8DF"    # Palette/Slate/250
    Brand:
      Primary: "#19C6D1"     # Palette/Teal/500
    Glass:
      Primary: "#FFFFFF1A"   # Palette/White/A10
    Inverse:
      Primary: "#102C40"     # Palette/Navy/800
  Foreground:
    Neutral:
      Primary: "#12324A"     # Palette/Navy/700
      Secondary: "#6B7C8C"   # Palette/Slate/700
      Tertiary: "#A2A4A7"    # Palette/Gray/500
      Disabled: "#8A99A8"    # Palette/Slate/550
    Inverse:
      Primary: "#FFFFFF"     # Palette/White/Base
      Secondary: "#FFFFFFA6" # Palette/White/A65
      Tertiary: "#C0D8E0"    # Palette/Slate/300
    Accent:
      Primary: "#7C6CF0"     # Palette/Purple/500
    Brand:
      Primary: "#19C6D1"     # Palette/Teal/500
  Icon:
    Inverse:
      Primary: "#FFFFFF"     # Palette/White/Base
      Inactive: "#7FA3B8"    # Palette/Slate/500
    Brand:
      Primary: "#2FD3D8"     # Palette/Teal/400
      Secondary: "#19C6D1"   # Palette/Teal/500
    Neutral:
      Secondary: "#7C929F"   # Palette/Slate/600
      Disabled: "#B9B9B9"    # Palette/Gray/400
      OnStrong: "#F1F4F8"    # Palette/Slate/25
  Border:
    Glass:
      Primary: "#FFFFFF29"   # Palette/White/A16
    Neutral:
      Primary: "#C2CDDD"     # Palette/Slate/350
      Secondary: "#D5DEE6"   # Palette/Slate/200
      Subtle: "#EAF0F3"      # Palette/Slate/50
      Strong: "#C2CDDD"      # Palette/Slate/350
    Inverse:
      Primary: "#FFFFFF"     # Palette/White/Base
  Status:
    Active:
      Primary: "#2FD3D8"     # Palette/Teal/400
    Live:
      Primary: "#3DDC84"     # Palette/Green/500
  window:
    "600": "#0F4457"         # Palette/Navy/600
    "750": "#0C2C44"         # Palette/Navy/750
    "900": "#0A1E33"         # Palette/Navy/900
  logo: "#7FE7EA"            # logo1
typography:
  title:
    t1:
      fontFamily: Noto Sans KR
      fontSize: 14px
      fontWeight: 700
      letterSpacing: 0em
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

Wave To Meditate는 명상 앱입니다. 화면은 어두운 남색 `window` 배경 위에 놓이고, 브랜드 색은 청록(`Brand`), 강조 색은 보라(`Accent`)입니다.

토큰은 Atomic과 Semantic 두 층으로 나뉩니다. Atomic은 색의 원재료이고, 화면에서는 Semantic만 씁니다.

## Colors

**Semantic만 씁니다.** `Palette/*`와 `logo1`은 Semantic이 참조하는 원재료입니다. 화면이나 컴포넌트에 직접 연결하지 않습니다. 기준 Semantic은 이 파일의 것입니다. 외부 라이브러리에 같은 이름의 토큰이 있어도 이 파일의 값을 따릅니다.

Semantic 토큰은 칠하는 대상에 따라 고릅니다.
- **Surface**: 프레임이나 도형의 면을 칠할 때 씁니다. 버튼처럼 "테두리를 배경과 같은 색으로 채우는" 경우에만 테두리에도 씁니다.
- **Foreground**: 글자를 칠할 때 씁니다. `Foreground/Accent/Primary`만 예외로, 도형을 칠할 때도 씁니다.
- **Icon**: 아이콘의 면과 선을 칠할 때 씁니다.
- **Border**: 선을 칠할 때 씁니다.
- **Status**: 상태를 나타내는 도형을 칠할 때 씁니다.
- **`window`**: 화면 배경 그라데이션에만 씁니다. 그라데이션의 세 색 지점이 `window/600`, `window/750`, `window/900`입니다.
- **`logo`**: 로고와 브랜드 심볼 벡터를 칠할 때만 씁니다.

토큰과 값이 같은 raw 색은 쓰지 않습니다. 이런 값이 보이면 토큰 연결이 빠진 것으로 보고 해당 토큰으로 바꿉니다.

`Palette/Slate/50`과 `100`, `Palette/Navy/750`과 `800`은 값이 비슷하지만 서로 다른 토큰입니다. 하나로 합치지 않습니다.

## Typography

모든 텍스트 스타일은 Noto Sans KR을 씁니다. 행간은 Figma의 자동(AUTO) 값을 따르고, 자간은 0입니다.

- **`title/t1`**: 앱 이름("Wave To Meditate")을 표시할 때 씁니다.
- **`button/b3`**: Large 크기 WButton의 라벨에 씁니다.
- **`inside/i2`**: Small 크기 WButton의 라벨과 Pill/Status의 글자에 씁니다.

지금 등록된 텍스트 스타일은 이름과 값을 바꾸지 않고 그대로 씁니다.

## Layout & Spacing

간격 토큰은 버튼 전용입니다.
- **Inset**: 버튼 좌우 안쪽 여백입니다. 버튼 크기에 맞춰 씁니다(Large → `InsetLarge`, Small → `InsetSmall`).
- **`Gap`**: 버튼 안에서 라벨과 아이콘 사이 간격입니다. 크기와 관계없이 같은 값을 씁니다.

## Shapes

모서리 토큰도 버튼 전용입니다. 버튼 크기에 맞춰 씁니다(Large → `Radius/Button/Large`, Small → `Radius/Button/Small`).

카드 하단에 붙는 버튼(`Placement=CardBottom`)은 아래쪽 두 모서리만 둥글고 위쪽 모서리는 각져 있습니다.

## Components

정확한 속성(Props)과 변형별 토큰 연결은 각 Component Contract에서 확인합니다.

### WButton
Contract: [WButton](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2064-627)

WButton은 네 가지 축을 조합해서 씁니다.
- **Type**: Main은 브랜드 면을 칠한 버튼, Alternative는 중립 면을 칠한 버튼, Outlined는 테두리와 브랜드 글자만 있는 버튼, Ghost는 글자만 있는 버튼입니다.
- **Size**: Large와 Small 중에서 고릅니다.
- **Placement**: 혼자 놓이면 Standalone, 카드 하단에 붙으면 CardBottom을 씁니다.
- **State**: Default와 Disabled가 있습니다. Disabled에서는 모든 Type의 글자가 `Foreground/Neutral/Disabled`로 바뀌고, Main과 Alternative의 면은 `Surface/Neutral/Disabled`로 바뀝니다.

1px 테두리 슬롯은 모든 Type에 공통으로 있습니다. Main과 Alternative는 이 테두리를 배경과 같은 토큰으로 채웁니다. 그래서 이 두 배경 토큰(`Surface/Brand/Primary`, `Surface/Neutral/Secondary`)과 `Surface/Neutral/Disabled`는 테두리에도 쓸 수 있습니다.

라벨 앞뒤 아이콘은 필요할 때만 켜고, Icon 컴포넌트로 바꿔 끼웁니다.

카드 하단의 주요 CTA는 WButton `Main / Large / CardBottom`으로 만들고, 그림자를 넣지 않습니다. 예전 `Button/Primary-CardBottom`은 이 버튼으로 교체합니다.

### Icon
Contract: [Icon/arrow-right](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2004-107) · [Icon/circle-plus](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2004-115) · [Icon/chevron-down](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2004-110)

Icon 컴포넌트는 시안에서 추출해 14×14 크기, stroke 1로 정규화한 것입니다. 이 규격은 Icon 컴포넌트에만 적용합니다. 컴포넌트가 아닌 아이콘에는 적용하지 않습니다.

### Pill/Status
Contract: [Pill/Status](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2055-887)

반투명한 상태 태그로, 점 하나와 `inside/i2` 글자로 이뤄집니다. 원본 컴포넌트가 지금 캔버스에서 떨어져 있어서 복원할 예정입니다.

지금은 색이 raw 값으로 칠해져 있습니다. 같은 값의 토큰으로 바꿉니다.
- 면 → `Surface/Glass/Primary`
- 테두리 → `Border/Glass/Primary`
- 점 → `Status/Active/Primary`
- 글자 → `Foreground/Inverse/Primary`

### Toggle · Field/Select
Contract: [Toggle](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2004-343) · [Field/Select](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2004-356)

두 컴포넌트는 지금 외부 라이브러리의 Semantic에 연결돼 있습니다. 이 파일의 Semantic으로 다시 연결합니다. 이름이 같은 토큰은 이 파일의 값을 따르고, 이 파일에 없던 이름은 이 파일에 추가된 토큰을 씁니다.

## Do's and Don'ts

**Do**
- 화면과 컴포넌트에는 Semantic 토큰만 연결합니다.
- 칠하는 대상(면·글자·아이콘·선·상태)에 맞는 Semantic 그룹을 고릅니다.
- 앱 이름은 `title/t1`로 씁니다.
- 카드 하단 CTA는 WButton `Main / Large / CardBottom`으로 만듭니다.
- 화면 배경 그라데이션은 `window` 토큰으로, 로고와 브랜드 심볼은 `logo` 토큰으로 칠합니다.

**Don't**
- `Palette/*`나 `logo1`을 화면에 직접 연결하지 않습니다.
- 토큰과 값이 같은 raw 색을 그대로 두지 않습니다.
- 외부 라이브러리의 Semantic 토큰을 쓰지 않습니다.
- 카드 하단 CTA에 그림자를 넣지 않습니다.
- 예전 `Button/Primary-CardBottom`을 새 화면에 쓰지 않습니다.
- Icon 컴포넌트의 14×14·stroke 1 규격을 컴포넌트가 아닌 아이콘에 규칙으로 적용하지 않습니다.
- 값이 비슷한 Slate/50과 100, Navy/750과 800을 하나로 합치지 않습니다.
