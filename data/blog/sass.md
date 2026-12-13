---
title: 'SCSS'
date: '2021-02-17'
tags: ['CSS']
draft: false
summary: "css전처리기익스텐션 sass,scss는 css파일로 트랜스파일된다. '$'를 이용해 변수를 선언 부모자식간의 관계를 css작성시 활용할 수 있다. sass는 들여쓰기만으로, scss는 브라켓을 사용해서 구분 scss로 사용하는게 더 가독성이 좋다. 파일명이 '' 로 …"
---

## Syntactically Awesome Style StyleSheets

css전처리기익스텐션

sass,scss는 css파일로 트랜스파일된다.

# variable

'$'를 이용해 변수를 선언

```jsx
$font-stack : Helvetica, sans-serif;
$primary-color : #eee;

body {
	font: 100% $font-stack;
	color : $primary=color;
}
```

# Nesting

부모자식간의 관계를 css작성시 활용할 수 있다.

sass는 들여쓰기만으로, scss는 브라켓을 사용해서 구분

scss로 사용하는게 더 가독성이 좋다.

```jsx
nav{
	ul {
	margin : 0;
	padding : 0;
	}
	li { display : inline-block}
	a {
		display : block;
		padding : 6px 2px;
	}
}
```

# Modules

파일명이 '\_' 로 시작하는 파일은 트랜스파일되지 않고 다른파일에 종속된다.

```jsx
// _base.scss
$font-stack : Helvetica, sans-serif;
$primary-color : #eee;

body {
	font: 100% $font-stack;
	color : $primary=color;
}
```

```jsx
// style.scss
@use 'base';

.inverse {
	background-color : base.%primary-color;
	color : white;
}
```

# Mixin & function

css에 함수와 같은 개념을 사용할 수 있다.

```jsx
@mixin transform($property) {
	-webkit-transform : $property;
	-ms-transform : $property;
	transform : $property;
}

.box { @include transform(rotate(30deg));}
```

# Conditional

mixin내부에서 조건문을 사용해 css를 만들수 있다.

```jsx
@mixin triangle($size, @color, @direction) {
	height : 0;
	width : 0;

	@if $direction == up {
		border-bottom-color : $color;
	} @else if $direction == right {
		border-right-color = $color;
	}
}
```

# Inheritance

상속을 이용해 하나의 base로 다양한 css를 만들 수 있다.

```jsx
%message-shared {
	border : 1px solid #ccc;
}

.message {
	@extend %message-shared;
}

.success {
	@extend %message-shared;
	border-color : green;
}
```

# Operator

scss파일 안에서 연산을 할 수 있다.

```jsx
article[role="main"] {
	float : left;
	width : 600px / 960px * 100%;
}
```

# [ Applied project ]

https://github.com/praconfi/datePickerModal
