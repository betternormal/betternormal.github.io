---
title: 'HTML'
date: '2021-11-09'
tags: ['HTML']
draft: false
summary: 'html이란 웹페이지를 만들기 위한 언어이고 태그들의 집합이다 - 태그(Tag): 정보를 정의하는 형식 ex) 이름표 - 요소(Element): 내용을 포함한 태그 태그는 한 쌍으로 되어있고 열림과 닫힘으로 이루어져 있다. (일부는 하나의 태그안에서 열리고 닫힌다) 자…'
---

# HTML

**html이란 웹페이지를 만들기 위한 언어이고 태그들의 집합이다**

- 태그(Tag): 정보를 정의하는 형식 ex) 이름표
- 요소(Element): 내용을 포함한 태그

**태그는 한 쌍으로 되어있고 열림과 닫힘으로 이루어져 있다. (일부는 하나의 태그안에서 열리고 닫힌다)**

```html
<div></div>
<span> </span>

// 하나의 태그에서 열리고 닫히는 경우
<input />
<br />
<img src="img.jpg" />
```

![자주 사용되어지는 태그 순위이다. 실제로 사용되어지는 태그들은 대부분 이 안에 있다.](https://user-images.githubusercontent.com/64571546/104970331-6d14b080-5a2e-11eb-9766-64ec6d257190.png)

자주 사용되어지는 태그 순위이다. 실제로 사용되어지는 태그들은 대부분 이 안에 있다.

## 주요태그 간략설명

- head:
  메타데이터들을 포함하는 태그
- body:
  실제로 보여지는 문서내용
- title:
  문서의 제목 , 크롬에서는 tab의 제목으로 나타난다
- div:
  빈 컨테이너
- a:
  하이퍼링크로 다른페이지나 기타 url로 연결하는 태그
- script:
  스크립트 파일을 포함시킬때, 주로 Javascript파일을 쓴다
- link:
  CSS파일을 연결할때 사용
- img:
  이미지 보여주는 태그
- span:
  주로 텍스트를 인라인 형식으로 입력할 때 사용
- p:
  하나의 문단을 감쌀 때 쓰는 태그, 문단이기 때문에 자동 줄바꿈 된다
- ol:
  순서가 있는 리스트, 자식들이 숫자로 표현된다
- ul:
  순서가 없는 리스트, 자식들이 점으로 표현된다
- li:
  리스트들의 자식
- br:
  줄바꿈
- h1:
  헤드라인, 제목을 적을 때 사용되며 두께, 크기에 따라 h1 ~ h6까지 있다
- form:
  데이터를 전송할 때 사용하는 태그
- button:
  버튼을 만들 때 사용하는 태그

태그에 대한 주요 설명은 [MDN_Docs](https://developer.mozilla.org/ko/docs/Web/HTML/Element) 에서 확인할 수 있다.

너무 많기 때문에 외우려 하기보다는 어떤기능이 있다는것만 기억해두었다가 나중에 필요할때 찾아서 사용하는게 효율적이다

**태그들은 속성(attributes)를 가질 수 있는데, 태그의 구체적인 기능을 정의하는 경우도 있고, 태그에게 고유한 이름을 주는 경우에도 사용된다**

```html
// 입력태그 input에 달력 선택기능을 정의한 경우
<input type="date" />

// 멀티라인 입력태그 textarea에게 고유한 이름을 정의한 경우
<textarea id="my_textarea"></textarea>

id와 class를 정의하는경우 보통 id는 자바스크립트에서 요소를 검색할 때 사용되고, class는 CSS에서
사용한다
```

요소는 배치되는 모양에 따라 두 분류로 나눌수 있다. Block, Inline

- Block: 가로영역에 맞게 꽉채워져 표현되는 요소. 가로를 꽉 채우기때문에 이후 추가되는 요소는 줄바꿈 된다.
  ex) div, h1, p, ul, table..
- Inline: 자신의 내용만큼 공간을 차지하는 요소. 추가되는 요소들이 옆으로 생기게 된다
  ex) span, img, a ...

하지만 block, inline속성은 기본값일뿐, 수정할 수 있다.

![229A91FB-4315-4DFB-9DC8-FE9926C494D7_1_105_c.jpeg](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/accb39cc-171e-4642-a581-a94321df60cf/229A91FB-4315-4DFB-9DC8-FE9926C494D7_1_105_c.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211109%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211109T041406Z&X-Amz-Expires=86400&X-Amz-Signature=809f4c9bcf99673dc7e366897564790457b7f2cdf4d4a4fefc832407073d5b0b&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22229A91FB-4315-4DFB-9DC8-FE9926C494D7_1_105_c.jpeg%22)

## 시멘틱한 태그의 사용

대부분의 사람은 무언가를 웹에서 검색할 때 3페이지 이상 넘어가지 않는다.
검색엔진에 노출되지 않는것은 존재하지 않는것이나 마찬가지이기 때문에, 검색결과 상위에 노출되는 것은 중요하다. 검색결과 순위를 결정하는것은 검색엔진이고, 검색엔진은 html을 읽어서 그 순위를 정한다

순위를 정할 때 html의 내용을 읽어서 정보로서의 가치가 더 높은 페이지를 위로 올리게 된다. 그렇기 때문에 적절한 태그와 속성을 이용해 웹문서를 작성하는것은 중요하다

```html
// 같은 결과여도 의미가 다른 경우 1. <br />,
<p></p>
둘다 문단 종료 후 줄바꿈을 하지만, br태그는 단순 줄바꿈이고, p태그의경우 문단의 구분에 대한 정보가
있다. 2. 이미지로 표현한 텍스트, 텍스트태그 둘다 글씨가 보이지만 이미지로 표현된 글씨는 소리로
변환해야 할 때 없는 페이지로 인식된다 웹은 공공재이기 때문에 신체적인 장애가 있는 사람들도 사용할 수
있게 만들어야 한다
```

### 참고

- [생활코딩](https://opentutorials.org/course/1756/7475)
- [MDN](https://developer.mozilla.org/ko/docs/Web/HTML/Element)
