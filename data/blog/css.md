---
title: 'CSS '
date: '2021-01-19'
tags: ['CSS']
draft: false
summary: '(Cascading Style Sheets) 웹페이지를 사람에 비유해본다면, 마크업언어(HTML)은 몸의 구조(뼈, 근육)이고 CSS는 옷과 신발과 같이 외적으로 꾸며주는 역할을 한다. @charset은 문자 인코딩 방식을 지정한다. ⇒ 기계(컴퓨터, 브라우저)가 잘 …'
---

# CSS

(Cascading Style Sheets)

웹페이지를 사람에 비유해본다면, 마크업언어(HTML)은 몸의 구조(뼈, 근육)이고 CSS는 옷과 신발과 같이 외적으로 꾸며주는 역할을 한다.

### CSS 인코딩 방식 선언

@charset은 문자 인코딩 방식을 지정한다. ⇒ 기계(컴퓨터, 브라우저)가 잘 이해할 수 있도록 알려줌

자바스크립트 파일은 HTML 문서에 있는 \<script\>태그에 속성을 적지만, CSS파일은 외부 파일에 직접 적는다.

```jsx
@charset "utf-8";
```

### 외부 스타일 시트로 작업

- html에는 html코드만 추가하고 css코드는 외부 스타일 시트로 작업한다.
- link 태그로 html문서와 css문서를 연결함으로써 재사용성이 높아졌다.

```jsx
// <link>를 통한 외부 스타일 시트 사용
<head>
	<link rel="stylesheet" href="./main.css">
</head>
```

### css영향력

태그선택자 < 클래스선택자 < ID선택자(중복이라면 제일마지막에오는 선택자)

### id또는 태그 선택자가 아닌 class 선택자 사용

- id선택자는 유니크하기때문에 중복으로 사용할 수 없다.
- div, span과 같은 태그 선택자를 사용하면 한 태그에는 한 스타일밖에 줄 수 없다.
- class는 중복으로 사용할 수 있다.

### 반응형CSS - 미디어쿼리

@media(min-width: 800px){}

화면의 크기가 800보다 크다는것은 화면크기의 최소값이 800px이라는 것과 같다.

출처: 생활코딩

# **레이아웃: 화면을 나누는 방법**

## **HTML 구성**

기본적으로 콘텐츠의 흐름은 좌에서 우로, 위에서 아래로 흐른다. 먼저 수직으로 분할하고, 수직으로 분할된 div에서 height 속성을 이용해 수평 분할을 한다.

![Untitled](https://user-images.githubusercontent.com/64571546/105645021-6aa5d100-5edc-11eb-820e-7c853a815e3b.png)

![Untitled (1)](https://user-images.githubusercontent.com/64571546/105645026-7396a280-5edc-11eb-9e80-23564634002b.png)

```jsx
<div id="container">
  <div class="col w10">
    <div class="icon">아이콘 1</div>
    <div class="icon">아이콘 2</div>
    <div class="icon">아이콘 3</div>
  </div>
  <div class="col w20">
    <div class="row h40">영역1</div>
    <div class="row h40">영역2</div>
    <div class="row h20">영역3</div>
  </div>
  <div class="col w70">
    <div class="row h80">영역4</div>
    <div class="row h20">영역5</div>
  </div>
</div>
```

```
.w70 { width: 70%; }
.h40 { height: 40%; }
```

위와 같이 클래스 이름과 구현을 1:1로 일치시키는 CSS 작성 기법을 [Atomic CSS 방법론](https://www.sitepoint.com/css-architecture-block-element-modifier-bem-atomic-css/)🔗 이라고 한다.

## **레이아웃 리셋**

HTML의 문서가 갖는 기본 스타일이 레이아웃을 잡는 데 방해가 될 수 있다.

- 박스의 시작을 정확히 (0,0)의 위치에서 시작하고 싶은데, `<body>` 태그가 기본적으로 약간의 여백을 갖고 있습니다.
- width, height 계산이 여백을 포함하지 않아서 계산하기 힘듭니다. ( `box-sizing` )
- 브라우저마다 여백이나 글꼴이 조금씩 다르다.

위에 언급한 문제를 해결할 몇 줄의 코드를 적용시키기만 하면 된다.

```
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
}
```

## **Flexbox로 레이아웃 잡기**

flexbox 레이아웃은, 말 그대로 박스를 유연하게 늘리고 줄이는 방법을 토대로 레이아웃을 잡는 방법이다.

### **Flex 코드 분석하기**

flex는 부모 박스에 `display: flex`를 적용해줌으로, 자식 박스의 방향과 크기를 결정한다.
기본적으로, flex가 적용된 부모 박스의 자식 박스는 왼쪽으로 차례대로 붙게 됩니다.

```jsx
<div id="outer">
  <div class="box">box1</div>
  <div class="box">box2</div>
  <div class="box">box3</div>
</div>
```

```
#outer {
  display: flex;
  border: 1px dotted red;
  padding: 10px;
}

.box {
  border: 1px solid green;
  padding: 10px;
}

```

![Untitled (2)](https://user-images.githubusercontent.com/64571546/105645037-84dfaf00-5edc-11eb-98b7-ee96829a4f8a.png)

[codepen에서 보기](https://codepen.io/igotoweb/pen/ZEORQXL)

### **방향 (flex-direction)**

기본적으로 flexbox는 박스가 수직으로 분할되지만, 수평으로도 분할할 수 있다.

- row (기본값)
- column

### **Must know concepts: grow(팽창 지수), shrink(수축 지수), basis(기본 크기)**

자식 박스에 어떠한 속성도 주지 않으면, 그저 오른쪽으로 컨텐츠 크기만큼 배치됩니다. 이 때의 자식 박스의 flex 속성 기본값은 다음과 같습니다.
(flex 속성은 부모에 적용하는 것이 아닌, 자식 박스에 적용한다.)

```
flex: 0 1 auto;
```

Flexbox는 **기본 크기를 바탕으로 필요에 따라 늘릴 수 있다** 라는 컨셉이다.

flex 속성은 자식 박스를 어떤 식으로 늘릴지를 결정한다. 각각의 값이 의미하는 것은 다음과 같습니다.

```jsx
flex-grow: 0;
flex-shrink: 1;
flex-basis: auto;
```

```jsx
flex: <grow> <shrink> <basis>
```

grow, shrink는 단위가 없고, 비례하는 값이다. 박스를 여러개로 나누었을 때, 각 자식 박스가 갖는 grow값의 총 합이 n이라고 한다면. 이 때의 1은 1/n의 크기를 의미한다, 2는 2/n의 크기를 의미한다.

## — Test —

```jsx
<div id="outer">
  <div class="box target">.box.target</div>
  <div class="box">.box</div>
  <div class="box">.box</div>
</div>
```

### **grow: 이 박스는 얼마나 늘어날 수 있나요?**

grow를 1로 바꿔본다. 해당 박스는 가로의 남은 영역 전부만큼 늘어난다. (총 grow값의 합은 1+0+0이므로, .target은 1/1 = 100%이여야 하지만, .box 안에 이미 콘텐츠가 존재하므로 콘텐츠가 담긴 크기는 보장합니다)

```
.target {
  flex: 1 1 auto;
}
```

![Untitled (3)](https://user-images.githubusercontent.com/64571546/105645049-8b6e2680-5edc-11eb-99b7-d8c9f4ec3f67.png)

[codepen에서 보기](https://codepen.io/igotoweb/pen/pobKgdb)

box 클래스의 flex 속성에 grow를 1로 주면, 모든 박스가 늘어나려고(grow) 하므로, 결과적으로 동일한 비율로 박스가 늘어나게 된다. (총 grow 값 1+1+1, 각 박스는 1/3씩 크기를 가짐)

```
.box {
  flex: 1 1 auto;
}
```

![Untitled (4)](https://user-images.githubusercontent.com/64571546/105645053-93c66180-5edc-11eb-9276-321ecfa69805.png)

[codepen에서 보기](https://codepen.io/igotoweb/pen/mdEKVqo)

**grow 값은 비율을 의미한다.**

```
.box {
  flex: 1 1 auto;
}

.target {
  flex: 2 1 auto; /* 자식 박스가 총 세개인데, target만 2의 비율을 가지므로, 결과적으로 가로의 50%를 차지하게 됨 */
}
```

- .target의 grow 속성이 2, .box의 grow 속성이 1일 경우, `2+1+1`로 박스가 만들어지므로, 속성 1은 1/4의 크기를 가짐

![Untitled (5)](https://user-images.githubusercontent.com/64571546/105645058-9a54d900-5edc-11eb-88b2-3f8f77125924.png)

[codepen에서 보기](https://codepen.io/igotoweb/pen/PozaZeM)

### **shrink: 이 박스는 얼마나 줄어들 수 있나요?**

shrink는 grow와 반대로, 차지하는 비율만큼 박스 크기가 작아지게 만든다. shrink는 width나 basis에 따른 비율이어서 실제 크기를 예측하기 어렵다. 그래서 비율로 레이아웃을 지정할 경우 grow를 주로 사용합니다. shrink는 기본값인 1로 두어도 무방하다.

### **basis: 이 박스의 기본 크기는 몇인가요?**

박스가 grow나 shrink에 의해 늘어나거나 줄어들기 전 갖게 되는 기본 크기를 의미한다.

grow가 0일 때, basis 크기를 지정하면 그 크기는 보장된다.

```jsx
<div id="outer">
  <div class="left">메뉴</div>
  <div class="right">본문</div>
</div>
```

```
.left {
  flex: 0 1 100px; /* grow를 0으로 설정해줘야 100px 이상으로 늘어나지 않습니다. */
}

.right {
  flex: 1 1 auto; /* 우측 박스는 grow를 1로 설정해 나머지 공간을 채워줍시다 */
}
```

![Untitled (6)](https://user-images.githubusercontent.com/64571546/105645061-a0e35080-5edc-11eb-8a52-b89baf843cb6.png)

[codepen에서 보기](https://codepen.io/igotoweb/pen/qBNKbMy)

- `width`와 `flex-basis`를 동시에 적용하면, `flex-basis`가 우선된다.
- 안쪽 박스의 콘텐츠가 넘칠 경우, `width`가 정확한 크기를 보장하지 않는다.
- 안쪽 박스의 콘텐츠가 넘치는 경우를 대비해, `width` 대신 `max-width`를 쓸 수 있다. (`flex-basis`를 사용하지 않을 경우)

### **컨텐츠 수평 정렬 (justify-content)**

바깥 박스에 justify-content 속성을 이용하면, 안쪽 박스의 수평 정렬을 지정할 수 있다.

- flex-start
- flex-end
- center
- space-between

### **컨텐츠 수직 정렬 (align-items)**

바깥 박스에 align-items 속성을 이용하면, 안쪽 박스의 수직 정렬을 지정할 수 있습니다.

- flex-start
- flex-end
- center
- stretch

# Font

## **색상**

글자 색상으로는 `color` 속성을 사용한다. 값으로는 HEX (16진수로 RGB; Red Green Blue가 표현된 값) 또는 주요 색상 이름을 사용할 수 있습니다.

```
.box {
  color: #155724; /* 글자 색상 */
  background-color: #d4edda; /* 배경 색상 */
  border-color: #c3e6cb; /* 테두리 색상 */
}
```

## **글꼴**

글꼴은 `font-family`를 사용합니다.

```
.emphasize {
  font-family: "SF Pro KR", "MalgunGothic", "Verdana";
}
```

글꼴 이름은 여러 글꼴을 쉼표로 구분하여 적을 수 있는데 이는 순서대로 fallback(표현하고 싶은 글꼴이 없을 시에 사용하는 대비책)을 위한 글꼴이다.

### 외부 **글꼴**

기본적으로, 상대방의 컴퓨터에 깔려있지 않은 글꼴은 아무리 아름다운 글꼴을 내가 적용한다 해도 상대방의 웹브라우저에 보이지 않는다. 이 문제를 해결한 것이 바로 [웹 폰트 기술](https://d2.naver.com/helloworld/4969726)이다. 표현하고 싶은 글꼴을 누구에게나 아름답게 표현될 수 있도록 웹에서 필요에 따라 다운로드 받게 하는 기술이다. 하지만 링크된 문서를 읽어보면 아시겠지만, 생각보다 간단하게 구현할 수 있는 부분은 아닙니다.

[Google Fonts](https://fonts.google.com/)라는 서비스는 다양한 웹 폰트를 쉽게 사용할 수 있게 도와준다. 한글 글꼴도 많이있고, embed 할 수 있는 코드도 쉽게 사용할 수 있어 많이 이용한다.

## **크기**

`font-size`를 이용한다

```
.title {
  font-size: 24px;
}
```

### **단위**

글꼴 크기에서 중요한 것은 다름아닌 **단위**다.

두가지 종류의 단위, 절대 단위와 상대 단위가 있다.

- 절대 단위: px, pt 등
- 상대 단위: %, em, rem, ch, vw, vh 등

1. 절대적이고 확실한 크기로 정하고 싶을 때
   - `px`(픽셀)을 사용하면 된다. 다만, px은 접근성에 불리하다. 글꼴 크기가 고정되기 때문에, 작은 글씨를 보기 힘든 사용자가 브라우저 기본 글꼴 크기를 더 크게 설정 하더라도 이런 설정이 무시되는 단점이 있다. 결과적으로 개발자가 강조하려던 제목이 오히려 일반 텍스트보다 작게 보이는 결과를 초래할 수 있다. 또한 px은 모바일 기기와 같이 작은 화면이면서 고해상도인 경우에도 적합하지 않다. 기본적으로 고해상도에서는 1px이 모니터의 한 점보다 크게 업스케일(upscale)되기 때문에, 뚜렷하지 못한 형태로 출력될 수 있다. px은 화면 크기가 절대적인 경우에 (예를 들어 출력용) 유리합니다.
2. 보통의 경우
   - `rem`을 추천합니다. root의 글자 크기, 즉 브라우저의 기본 글자 크기가 1rem이며, 두배로 크게 하고 싶다면 2rem, 작게 하려면 0.8rem 등으로 조절해서 사용할 수 있습니다. 이는 사용자가 설정한 기본 글꼴 크기를 따르므로, 접근성에 유리합니다. (`em`은 부모 엘리먼트에 따라 상대적으로 크기가 변경되므로 계산이 어렵습니다. 이에 비해 `rem`은 root의 글자 크기에 따라서만 상대적으로 변합니다.)
3. 반응형 웹(responsive web)에서 기준점을 만들 때
   - 반응형 웹은 디바이스의 너비(width)에 따라 유동적인 레이아웃이 적용되는 웹사이트를 말합니다. 예를 들어, 데스크탑에서 볼 때, 스마트폰에서 세로 모드로 볼때, 가로 모드로 볼 때, 태블릿으로 볼 때가 각각 다를 수 있겠죠. 이 때에는 디바이스 크기 별로 CSS를 달리 적용해야 합니다. 이 때에, 디바이스 크기를 나누는 기준을 보통 `px`로 정합니다. 예를 들어 iPhone 12 Pro Max의 너비는 414px 입니다. 보통 450px 미만의 너비를 갖는 디바이스는 스마트폰 세로 모드로 생각해도 좋습니다. 크롬 브라우저에서는 자주 사용하는 디바이스의 너비(width)와 높이(height)별로 실제로 어떻게 보이는지 테스트해볼 수 있습니다.
4. 화면 너비 및 높이에 따른 상대적인 크기가 중요한 경우
   - 이 때에는 `vw`, `vh`를 사용하세요. 웹사이트의 보여지는 영역을 Viewport라고 하며, vw, vh는 viewport width 및 height를 의미합니다. 간혹 화면을 가득 채우며 딱 떨어지게 스크롤되는 사이트를 본 적이 있을겁니다. 이는 100vw, 100vh를 사용해 구현한 것입니다. (참고로 `<body>` 태그에서의 `%`는 HTML이 차지하는 모든 영역, 즉 지금은 보이지 않으나 스크롤했을 때 보이는 영역까지 포함했을 때에 비율입니다.)
     - [예시 사이트 1](https://www.tesla.com/)
     - [예시 사이트 2](https://www.krause.studio/#one)
     - [예시 사이트 3](https://redredefined.preciosacomponents.com/)

## **기타 스타일링**

다음은 알면 유용한 텍스트 꾸미기와 관련된 속성입니다. 어떻게 사용해야 하는지는 직접 w3school이나, mdn에서 검색해서 찾아보세요!

- 굵기: `font-weight`

구글 폰트에서 추가해서 embed 할 수 있다.

주로 400 / 700 이 쓰인다.

bolder lighter와 같은 비교단위는 지양한다.

보통 400 700 사용

- 밑줄, 가로줄: `text-decoration`

![Untitled (11)](https://user-images.githubusercontent.com/64571546/106673011-58224a80-65f4-11eb-9a77-532e46865938.png)

- 자간: `letter-spacing`

![Untitled (12)](https://user-images.githubusercontent.com/64571546/106673053-6708fd00-65f4-11eb-89be-99375f68b47e.png)

- 행간: `line-height`

![line-height](https://user-images.githubusercontent.com/64571546/106673071-6e300b00-65f4-11eb-9f7b-a93f45cfadf1.gif)

## **정렬**

가로로 정렬할 경우 `text-align`을 사용합니다.

세로로 정렬할 경우

보통 `vertical-align`을 생각하기 쉽지만, 이는 부모 엘리먼트의 종류를 특정해야 한다. (부모 엘리먼트가 `display: table-cell` 일 경우에만 사용 가능)

결국 세로 정렬이란 것은 둘러싸고 있는 박스의 높이가 글자 높이보다 큰 경우에 발생하는 것인데, displaly : flex 속성을 준 뒤, 바깥 박스에 align-items 속성을 이용하면, 안쪽 박스의 수직 정렬을 지정할 수 있다.

## **CSS Units**

> CSS에서 사용되는 수치 단위들절대길이단위, 상대길이단위

![https://media.vlpt.us/images/praconfi/post/b5c99ca0-123e-4664-b641-fec136f68a22/image.png](https://media.vlpt.us/images/praconfi/post/b5c99ca0-123e-4664-b641-fec136f68a22/image.png)

절대길이단위들은 항상 동일한 크기이다.

![https://media.vlpt.us/images/praconfi/post/fe531e6a-c855-4626-9fc7-79061130eaab/%EC%8A%A4%ED%81%AC%EB%A6%B0%EC%83%B7,%202020-08-01%2002-07-16.png](https://media.vlpt.us/images/praconfi/post/fe531e6a-c855-4626-9fc7-79061130eaab/%EC%8A%A4%ED%81%AC%EB%A6%B0%EC%83%B7,%202020-08-01%2002-07-16.png)

상대길이단위는 다른요소(상위요소의 글꼴크기 및 viewport크기 등) 상대단위를 사용하면

텍스트나 다른 요소의 크기가 페이지의 크기에 비례하여 조정된다.

현대에는 데스크탑, 태블릿, 핸드폰등 다양한 크기에 맞춰 반응형웹을 만들기 때문에 상대길이단위가 사용하기 적합하다.

### em

- 부모요소의 폰트크기(를 비율료 조절할 수 있다.)
- 기본 16px = 1em
- 반응형 웹에 적합

### rem(root em)

- root요소의 폰트크기(를 비율로 조절할 수 있다.)
- 기본 16px = 1em

> em vs rem

![https://media.vlpt.us/images/praconfi/post/dc9929a8-48df-4c4d-a966-1938af9947bb/image.png](https://media.vlpt.us/images/praconfi/post/dc9929a8-48df-4c4d-a966-1938af9947bb/image.png)

em의 경우 바로위 부모 element의 영향을 받는다. 여러 depth가 있고 같은 em크기 속성을 갖는다면깊이별로 계속 상대적 크기값을 물려받는다.

![https://media.vlpt.us/images/praconfi/post/af43322d-7161-4ee1-a6a8-d99b6f1d7e3d/image.png](https://media.vlpt.us/images/praconfi/post/af43322d-7161-4ee1-a6a8-d99b6f1d7e3d/image.png)

rem을 사용하면 무조건 최상의 element (html태그)의 기본 font-size를 기준삼는다.어떤 깊이에있던 무조건 html태그값에 기준한 상대적인 값을 갖는다.

아래와같이 사용하면 기기별로 비율을 다르게 할 수 있다.

![https://media.vlpt.us/images/praconfi/post/97de5122-7200-4db7-90fb-a2658f1ce473/image.png](https://media.vlpt.us/images/praconfi/post/97de5122-7200-4db7-90fb-a2658f1ce473/image.png)

### vw, vh (viewport width, viewport height)

- viewport의 %와 비슷
- vw : 브라우저화면 + 스크롤바 크기
- vh : 브라우저 화면 height

ex)뷰포트의 높이값이 900px일때 1vh는 9px이게된다.뷰포트의 너비값이 750px이라면 1vw는 7.5px이게된다.

참고[https://developer.mozilla.org/ko/docs/Learn/CSS/Building_blocks/Values_and_units](https://developer.mozilla.org/ko/docs/Learn/CSS/Building_blocks/Values_and_units)

[https://medium.com/@idchoi2/css-%EC%9C%A0%EB%8B%9B-unit-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0-%EB%B0%98%EC%9D%91%ED%98%95%EC%9B%B9%EC%97%90%EB%8A%94-474cea0c10c0](https://medium.com/@idchoi2/css-%EC%9C%A0%EB%8B%9B-unit-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0-%EB%B0%98%EC%9D%91%ED%98%95%EC%9B%B9%EC%97%90%EB%8A%94-474cea0c10c0)

## 유용한 그래픽 툴

스케치 + 제플린
관련글 https://brunch.co.kr/@zalhanilll/385
