---
title: 'emmet'
date: '2021-11-11'
tags: ['HTML']
draft: false
summary: 'html, css를 작성할 때 단축키로 빠르게 만들수 있도록 도와주는 플러그인이다. - vscode: 기본적으로 설치되어 있다. - eclipse: 플러그인 설치 필요 설치관련 글 단축어를 입력한뒤 Tab(vscode)이나 Ctrl + E(eclipse)를 누르면 ht…'
---

# emmet

**html, css를 작성할 때 단축키로 빠르게 만들수 있도록 도와주는 플러그인이다.**

## 설치방법

- vscode: 기본적으로 설치되어 있다.
- eclipse: 플러그인 설치 필요  
  [설치관련 글](https://parkjye.tistory.com/53)

## 사용방법

단축어를 입력한뒤 Tab(vscode)이나 Ctrl + E(eclipse)를 누르면 html코드로 변환된다

```html
div*5 => div태그 5개 생성.

<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
```

```html
div.item*5 => class="item" 인 div태그 5개 생성

<div class="item"></div>
<div class="item"></div>
<div class="item"></div>
<div class="item"></div>
<div class="item"></div>
```

```html
div#box$*10 => id가 box1...10 까지 증가하면서 생성. -> id는 중복되면 안되기 때문에

<div id="box1"></div>
<div id="box2"></div>
<div id="box3"></div>
<div id="box4"></div>
<div id="box5"></div>
<div id="box6"></div>
<div id="box7"></div>
<div id="box8"></div>
<div id="box9"></div>
<div id="box10"></div>
```

```html
(h1+p+p)*3 => h1태그, p태그, p태그 순으로 나오고 3번 반복된다.

<h1></h1>
<p></p>
<p></p>
<h1></h1>
<p></p>
<p></p>
<h1></h1>
<p></p>
<p></p>
```

```html
ul#list1>li.item*5 => ul태그의 id는 list1이고 자식으로 class가 item인 5개의 li 태그를 생성!

<ul id="list1">
  <li class="item"></li>
  <li class="item"></li>
  <li class="item"></li>
  <li class="item"></li>
  <li class="item"></li>
</ul>
```

```html
div>ul>li^ol>li => div태그의 자식으로 ul태그, up태그의 자식으로 li태그 이후 1depth올라가서 ol태그와
그 자식태그 생성

<div>
  <ol>
    <li></li>
  </ol>
  <ul>
    <li></li>
  </ul>
</div>
```

```html
div>(header>ul>li*2>a)+footer>p => 그룹화 응용

<div>
  <header>
    <ul>
      <li><a href=""></a></li>
      <li><a href=""></a></li>
    </ul>
  </header>
  <footer>
    <p></p>
  </footer>
</div>
```

```html
p{hello} => 텍스트 추가

<p>hello</p>
```

```html
p.class${item $}*5 => $로 자동증가값 변수 설정

<p class="class1">item 1</p>
<p class="class2">item 2</p>
<p class="class3">item 3</p>
<p class="class4">item 4</p>
<p class="class5">item 5</p>
```

자주 사용되는 명령어들은 [emmet-cheat-sheet](https://docs.emmet.io/cheat-sheet/)에서 확인해볼 수 있다.
