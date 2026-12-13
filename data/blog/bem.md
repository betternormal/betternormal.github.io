---
title: 'BEM'
date: '2021-02-10'
tags: ['CSS']
draft: false
summary: 'CSS class 이름을 정하는 방법론중 하나이다. - 프로젝트가 커지고 복잡하지면 코드가 어떻게 정리되어있는가가 효율성의 중요한 키이다. - 코드를 쓰는데 쓰이는 시간 , 작성하는 코드의양 , 브라우저가 얼마나 많은 양의 코드를 로드해야 하는지 등 이것은 다른사람들과…'
---

- CSS class 이름을 정하는 방법론중 하나이다.
- 프로젝트가 커지고 복잡하지면 코드가 어떻게 정리되어있는가가 효율성의 중요한 키이다.
- 코드를 쓰는데 쓰이는 시간 , 작성하는 코드의양 , 브라우저가 얼마나 많은 양의 코드를 로드해야 하는지 등 이것은 다른사람들과 일하고, 높은 생산성이 중요할 때 특히 중요해진다.
- BEM은 기본적으로 ID를 사용하지 않으며, class만을 사용한다.
- '어떻게 보이는가'가 아니라 **'어떤 목적인가'** 에 따라 이름을 짓는다. 예를 들어, 에러 메시지를 띄우는 P 태그에게는.red가 아닌, .error 라는 이름을 줘야한다.
- 이름을 연결할 때는block-name 과 같이 하이픈 하나만 써서 연결한다

## BEM (Block, Elements and Modifiers)

### Block

- 의미적으로 독립된 개체
- 재사용 가능한 기능적으로 독립적인 페이지 컴포넌트(A functionally independent page component that can be reused)

ex) header, container, menu, checkbox, input

### Element

- 블럭을 구성하는 단위
- 의미적으로 독립되지 않은, Block에 종속되는 부속
- 자신이 속한 블럭 내에서만 의미를 가지기 때문에 떼어서 다른데 쓸 수 없다.

ex) menu item, list item, checkbox caption, header title

### Modifier

블럭이나 엘레먼트를 다양화, 구분짓는 속성

ex) disabled, highlighted, checked, fixed, size big, color yellow

```
<ul class="tab">
  <li class="tab__item tab__item--focused">탭 01</li>
  <li class="tab__item">탭 02</li>
  <li class="tab__item">탭 03</li>
</ul>

```

위 코드에서 `--focused`가 수식어에 해당한다. **불리언(boolean) 타입**이라고 하는데, 값이 true라고 가정하고 사용한다.

**키-밸류(key-value)** 타입도 있는데, 하이픈으로 성질-내용을 작성한다.

![Untitled (13)](https://user-images.githubusercontent.com/64571546/107441759-29b6e900-6b79-11eb-96c6-00a4887a770a.png)

### example

![Untitled (16)](https://user-images.githubusercontent.com/64571546/107441955-8914f900-6b79-11eb-8929-3916df4db0c3.png)

위의 세 버튼은 Block 이지만 Modifier에 의해 고유의 특성을 갖게된다.

block--modifier-value 양식에 따라

```html
<button class="button">Normal button</button>
<button class="button button--state-success">Success button</button>
<button class="button button--state-danger">Danger button</button>
```

위와 같이 클래스 이름을 지을 수 있다.

### 장점

- 모듈화

블럭스타일은 한페이지에서 다른 요소에 의존할 일이 없기 때문에 [problems from cascading.](https://www.phase2technology.com/blog/used-and-abused-css) 을 겪지 않게 된다.

[https://www.phase2technology.com/blog/used-and-abused-css](https://www.phase2technology.com/blog/used-and-abused-css)

- 재사용성

독립된 블럭을 다양한 방법으로 배치하고 재사용할 수 있다.

css 코드의 양은 줄어들고 결과적으로 유지보수 해야하는 코드의 양도 줄어들게 된다.

나만의 코드 라이브러리를 만들어서 css를 효율적으로 사용할 수 있게한다.

- 구조

BEM방법론은 나의 css코드를 간단하고 이해하기 쉬운 견고한 구조로 만들어 준다.

**1. 클래스네임만으로 마크업 구조를 알 수 있습니다.**블럭과 엘리먼트로 구분되기 때문에 어디서부터 떼어다 쓸 수 있는지, 어디부터 종속되는지 알 수 있습니다.

**2. SASS의 부모참조자(&)와 찰떡궁합!**쓰기가 무척 편해요!!

블럭 안에 있더라도 다른곳에서 독립적으로 쓰일 수 있다면 블럭네이밍을 한다.

**BEM 방법론은 ID에는 사용할 수 없고, 오직 클래스명에만 활용할 수 있다는 점**

에 주의해야 합니다.

스타일시트와 HTML 역시 **DRY(don’t repeat yourself)**로 유지되어야 하기 때문입니다.

더 나은 의미론적인 방식을 찾았을때 클래스명을 업데이트 시키는데는 문제가 없어야 합니다.

그리고 요소들은 어떻게 스타일시트를 구조화하고 어떻게 레이아웃을 다룰지 생각하도록 도움을 주는 클래스명의 핵심이 된다.

## Naming

적합한 스타일가이드는 개발속도, 디버그, 기존코드에 새로운 기능을 추가하는 속도를 효과적으로 올려준다.대부분의 css코드들은 네이밍의 구조없이 작성되어있다. 이것은 장기적으로 유지하기 힘든 css코드를 만든다.

bem방법론은 개발에 참여한 모두가 하나의 코드를 같은 언어로 이해하고 소통할수 있게 해준다. 적합한 이름짓기는 웹사이트의 디자인을 변경시키는 상황을 대비시켜준다.

### Example

Suppose you have block form with modifiers `theme: "xmas"` and `simple: true` and with elements `input` and `submit`, and element `submit` with its own modifier `disabled: true` for not submitting form while it is not filled:

```html
<!--**HTML**-->
<form class="form form--theme-xmas form--simple">
  <input class="form__input" type="text" />
  <input class="form__submit form__submit--disabled" type="submit" />
</form>

****<!--**CSS**-->
****.form { } .form--theme-xmas { } .form--simple { } .form__input { } .form__submit { }
.form__submit--disabled { }
```

### Example2

따라서 BEM은 아래와 같이 사용하지 않습니다.

```html
<!--잘못된 예시-->
<form class="search-form">
  <div class="search-form__content">
    <input class="search-form__content__input" />
    <button class="search-form__content__button">Search</button>
  </div>
</form>
```

위 형태는 block-name\_\_element-name이란 형식을 따르고 있지 않다.

클래스네임에 캐스케이딩을 여러번 표시할 필요가 없기 때문에

아래와 같이 사용한다.

```html
<!--맞는 예시-->
<form class="search-form">
  <div class="search-form__content">
    <input class="search-form__input" />
    <button class="search-form__button">Search</button>
  </div>
</form>
```

### Example3

![Untitled (14)](https://user-images.githubusercontent.com/64571546/107441805-3cc9b900-6b79-11eb-80e7-2e27b7be3b76.png)

공식문서 get started

[http://getbem.com/introduction/](http://getbem.com/introduction/)

공식문서 네이밍

[http://getbem.com/naming/](http://getbem.com/naming/)
