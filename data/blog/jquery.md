---
title: 'jQuery'
date: '2021-02-19'
tags: ['Javascript']
draft: false
summary: '그당시 이를 해결해줌과 동시에 간결한 문법을 가진 Jquery가 유행했다. - 크로스 브라우징 이슈 해결 - CSS 선택자로 DOM요소를 쿼리 - 간단한 애니메이션 정의 - AJAX요청 등의 이유로 jQuery는 2010년 초반 전성기를 맞이한다. 하지만 자바스크립트의…'
---

> 초기 자바스크립트는 브라우저별 호환성이 좋지 못했다.
> 그당시 이를 해결해줌과 동시에 간결한 문법을 가진 Jquery가 유행했다.

- 크로스 브라우징 이슈 해결
- CSS 선택자로 DOM요소를 쿼리
- 간단한 애니메이션 정의
- AJAX요청

등의 이유로 jQuery는 2010년 초반 전성기를 맞이한다.

하지만 자바스크립트의 새로운 버전(ES5, ES6)가 나오게 되면서 제이쿼리의 장점들을 대체하기 시작했고 무거운 제이쿼리 성능은 구형브라우저, **모바일 기기**에서 속도문제가 발생하게 된다.

- $(selector) 패턴은 querySelectorAll()로 대체
- Element.classList를 사용하여 CSS 클래스 이름을 전환 가능
- CSS 스타일 시트에서 시각적인 애니메이션을 정의하는 것을 지원.
- $ .ajax 요청은 Fetch Standard로 대체
- addEventListener() 인터페이스는 플랫폼 간 사용에 충분히 안정적

**속도비교 코드(DOM의 클래스 조작)**

```jsx
console.time('jQuery')
$('#header').addClass('hi')
console.timeEnd('jQuery')

console.time('vanilla')
document.getElementById('header').classList.add('hi')
console.timeEnd('vanilla')
```

위처럼 정말 간단한 스크립트도 jQuery보다 바닐라가 3~10배 이상 빠른 속도로 실행한다.제이쿼리의 용량까지 고려한다면 더많은 속도차이가 나게될 것이다.

jQuery에서 $이나 $(elem)를 하나 추가하는 순간 함수가 하나 더 실행되는 것이다.

위의 예시에선 0.0n ~ 0.n 밀리 초대의 일이지만, 각종 함수가 쌓이고 쌓이다 보면 그 결과는 쉽게 무시할 수 없게 비대해진다.

이외에도 아래와 같은 여러 이유들에 의해 jQuery는 영향력이 적어지고 있다.

- **Node.js**
  node.js의 등장과 함께 JS는 더이상 단지 ‘브라우저의 언어’라는 명목에서 벗어나 서버 사이드 언어로 발전했다. 하지만 jQuery는 오로지 client-side에서 DOM을 조작하는 라이브러리라는 점에서 가치가 떨어진다.
- **새로운 프론트엔드 프레임워크/라이브러리**

  React, Angular, Vue처럼 더 직관적이고 최신 기술의 프론트엔드 프레임워크/라이브러리가 등장하면서 jQuery의 인기는 절감되었다.

  애니메이션의 경우, GSAP(GreenSock Animation Platform)이라는 애니메이션에만 집중한 라이브러리가 훨씬 더 빠른 성능을 보인다.

하지만 **기존의 많은 작업**들이 제이쿼리로 작성되었고, 간단한 작업을 할때는 편리하기 때문에 알고있는것이 좋을것이라 생각된다.

### **대안**

- **document.querySelector** 같은 순수 자바스크립트 메소드
- **zepto.js:** 가벼운 제이쿼리
- **axios,** **superagent:** AJAX 대체

### 제이쿼리 특성

- 엘리먼트를 선택하는 방법이 강력하다
- 선택된 엘리먼트들을 효율적으로 제어할 수 있는 다양한 수단을 제공한다.
- 제이쿼리만의 문법을 가지고 있다 ($대신 jQuery입력해도 같다)

문법이 주어와 서술어로 구성되어 인간의 언어와 닮아있다.
$(제어대상).method1().method2(); //체이닝

```jsx
<html>
  <body>
  	<div class="welcome"></div>
		<div class="welcome"></div>
		<script type="text/javascript" src="<https://ajax.googleapis.com/ajax/libs/jquery/1.6.2/jquery.min.js>">		     </script>
		<script type="text/javascript">
  		$('.welcome').html('hello world!').css('background-color', 'yellow');
    </script>
  <body>
</html>

```

## wrapper

### jQuery(엘리먼트 오브젝트 | CSS스타일 선택자)

앞 jQuery부분이 wrapper, 인자로 전달된 요소들에 jQuery의 기능성을 부가해서 반환한다.

> 레퍼의 안전한 사용

$(엘리먼트) 와 jQuery(엘리먼트)는 같은 의미지만 $를 사용하는
다른 라이브러리들과의 충돌 때문에 아래와 같은 방법을 사용한다.

- jQuery 사용

```jsx
<script type="text/javascript">//$ 대신 jQuery를 사용 jQuery('body').html('hello world');</script>
```

- 함수를 선언하고 인자로 $(제이쿼리 객체)를 넣어준다.

```
<script type="text/javascript">
	//$를 함수의 지역변수로 선언해서 외부에 있을지 모르는 타 라이브러리의 $와의 충돌을 예방
	(function($){
	  $('body').html('hello world');
	})(jQuery) // (jQuery) 선언과 동시에 호출
</script>

```

### 제어대상 지정하는 방법

- jQuery(selector, [context]) // 두번째인자는 옵션 ex) this // this는 이벤트를 발생시킨 엘리먼트

```
<html>
    <body>
        <ul>
            <li>test2</li>
        </ul>
        <ul>
            <li>test</li>
        </ul>
        <script type="text/javascript" src="<https://ajax.googleapis.com/ajax/libs/jquery/1.6.2/jquery.min.js>"></script>
        <script type="text/javascript">
            (function($) {
                $('ul.foo').click(function(){
                    $('li', this).css('background-color', 'red');
                });
            })(jQuery)
        </script>
    </body>
</html>

```

- jQuery (element)

```
<html>
    <body>
        <script type="text/javascript" src="<https://ajax.googleapis.com/ajax/libs/jquery/1.6.2/jquery.min.js>"></script>
        <script type="text/javascript">
            jQuery(document.body).css("background-color", "black");
        </script>
    </body>
</html>

```

## 선택자

wrapper에는 CSS선택자가 위치할 수 있는데 이를 통해 엘리먼트를 빠르고 정확하게 지정할 수 있다.

```jsx
#tutorial // id 선택자
.tutorial // class 선택자
li // element 선택자
#tutorial, #mysql // 다중 선택자

#list li:wq(2) // 인자와 인덱스가 동일한 엘리먼트를 찾아내는 선택자
#list li:gt(1) // 인자보다 인덱스가 큰 엘리먼트를 찾아내는 선택자
#list li:lt(2) //인자보다 인덱스가 작은 엘리먼트를 찾아내는 선택자
#list li:even // 0번째 2번째 4번째 짝수의 인덱스 값을 가진 엘리먼트를 찾아내는 선택자
#list li:odd // 1번째 3번째 5번째 홀수의 인덱스 값을 가진 엘리먼트를 찾아내는 선택자
#list li:first //첫번째 인덱스 엘리먼트에 대한 선택자
#list li:last // 마지막 인덱스 엘리먼트에 대한 선택자

[attributes*="BC"] // 속성의 값에 주어진 문자열이 포함되는 엘리먼트를 찾아내는 선택자
[속성="DEFG"] // 속성의 값과 주어진 문자열이 일치하는 엘리먼트를 찾아내는 선택자
[target!="DEFG"] // 속성의 값과 주어진 문자열이 일치하지 않는 엘리먼트를 찾아내는 선택자
[target^="B"] // 속성의 값으로 주어진 문자열이 처음 등장하는 엘리먼트를 찾아내는 선택자
[target$="H"] // 속성의 값으로 주어진 문자열이 마지막으로 등장하는 엘리먼트를 찾아내는 선택자
[target] //속성이 존재하는 엘리먼트를 찾아내는 선택자
[target][id] // 속성들이 존재하는 엘리먼트를 찾아내는 선택자
```

## chain

wrapper로 시작해서 다양한 메소드들을 .으로 구분해서 연속적으로 연결할 수 있다.

```
<html>
    <body>
        <a id="tutorial" href="<http://jquery.com>" target="_self">jQuery</a>
        <script type="text/javascript" src="<https://ajax.googleapis.com/ajax/libs/jquery/1.6.2/jquery.min.js>"></script>
        <script type="text/javascript">
            jQuery('#tutorial').attr('href', '<http://jquery.org>').attr('target', '_blank').css('color', 'red');
        </script>
    </body>
</html>

```

- 코드가 간결해진다.
- 인간의 언어와 유사해서 사고의 자연스러운 과정과 일치한다.

## event

시스템에서 일어나는 사건을 의미
JS나 jquery에서 이벤트란 브라우저에서 일어나는 사건을 의미한다

ex) 클릭, 마우스이동, 타이핑, 페이지 로딩 등
이벤트가 발생했을 때 작동할 로직을 시스템에게 알려주면 이벤트가 발생했을 때 그 로직을 호출한다.

> jQuery의 이벤트

- 크로스브라우징의 문제를 해결해줌
- bind로 이벤트 핸들러를 설치하고, unbind로 제거
- trigger로 이벤트 핸들러를 강제로 실행
- click이나 ready와 같이 다양한 이벤트 헬퍼를 제공한다.

### bind, unbind, trigger를 이용한 이벤트 핸들링

```jsx
<script type="text/javascript" src="<https://ajax.googleapis.com/ajax/libs/jquery/1.6.2/jquery.min.js>"></script>
<script type="text/javascript">
    function clickHandler(e){
        alert('thank you');
    }
		// 익명함수 이벤트를 설치할때의 로직들은 보통 재활용되지 않기 때문에 익명함수로 사용한다.
    $(document).bind('ready', function(){ // 준비가 되면 ready라는 함수가 실행된다. 안전하게 이벤트를 설치하기 위해(자바스크립트가 엘리먼트보다 먼저 호출되는 경우가 있다.)
         $('#click_me').bind('click', clickHandler);
         $('#remove_event').bind('click', function(e){
             $('#click_me').unbind('click', clickHandler); // unbind할 때 어떤 이벤트타입에 어떤 이벤트 핸들러인지 정확히 전달해야 한다.
         });
         $('#trigger_event').bind('click', function(e){
             $('#click_me').trigger('click');
         });
     })
</script>

```

### 이벤트 헬퍼를 사용하는 경우

```jsx
<script type="text/javascript">
    function clickHandler(e){
        alert('thank you');
    }
    $(document).ready(function(){ //ready라는 메소드를 사용하는게 더 간결하고 직관적이다.
         $('#click_me').click(clickHandler);
         $('#remove_event').click(function(e){
             $('#click_me').unbind('click', clickHandler);
         });
         $('#trigger_event').click(function(e){
             $('#click_me').trigger('click');
         });
     })
</script>

```

## 엘리먼트 제어(manipulation)

### 자식으로 삽입

```jsx
<p>I would like to say:</p>
<script>
	$("p").append("<strong>Hello</strong>");
</script>
```

![https://images.velog.io/images/praconfi/post/ac1dde85-6200-4fba-9399-e9425df44b70/image.png](https://images.velog.io/images/praconfi/post/ac1dde85-6200-4fba-9399-e9425df44b70/image.png)

### 형제로 삽입

```jsx
<p>I would like to say:</p>
<script>
	$("p").after("<b>Hello</b>");
</script>

```

![https://images.velog.io/images/praconfi/post/a511cedf-f7c8-4461-946a-b5fcb790ae3b/image.png](https://images.velog.io/images/praconfi/post/a511cedf-f7c8-4461-946a-b5fcb790ae3b/image.png)

### 부모로 감싸기

```jsx
<span>Span Text</span>
<strong>What about me?</strong>
<span>Another One</span>
<script>
	$("span").wrap("<div><div><p><em><b></b></em></p></div></div>");
</script>

```

![https://images.velog.io/images/praconfi/post/1a7fcef9-5292-484f-a89e-9537fdbd3a6d/image.png](https://images.velog.io/images/praconfi/post/1a7fcef9-5292-484f-a89e-9537fdbd3a6d/image.png)

### 삭제

```jsx
<body>
  <p>Hello</p>
  how are
  <p>you?</p>
  <button>Call remove() on paragraphs</button>
  <script>
	    $("button").click( function () {
	        $("p").remove();
	    });
  </script>
</body>
```

![https://images.velog.io/images/praconfi/post/f0d4a1a8-7df2-4019-8a6c-c5d63442c1f2/image.png](https://images.velog.io/images/praconfi/post/f0d4a1a8-7df2-4019-8a6c-c5d63442c1f2/image.png)

### 치환

```jsx
<body>
  <p> Hello </p>
  <p> cruel </p>
  <p> World </p>
  <script>
    $("<b>Paragraph. </b>").replaceAll("p"); // check replaceWith() examples
  </script>
</body>
```

![https://images.velog.io/images/praconfi/post/31265742-79e9-4334-bf41-ff06bef2afb8/image.png](https://images.velog.io/images/praconfi/post/31265742-79e9-4334-bf41-ff06bef2afb8/image.png)

### 클래스

```jsx
<body>
    <p class="blue"> Click to toggle </p>
    <p class="blue highlight"> highlight </p>
    <p class="blue"> on these </p>
    <p class="blue"> paragraphs </p>
    <script>
         $("p").click( function () {
             $(this).toggleClass("highlight");
         });
    </script>
</body>
```

![https://images.velog.io/images/praconfi/post/aac5c7e8-7139-4c33-b851-8d00e61e7ff7/image.png](https://images.velog.io/images/praconfi/post/aac5c7e8-7139-4c33-b851-8d00e61e7ff7/image.png)

### 속성제어

```jsx
<body>
    <input type="text" value="some text"/>
    <p></p>
    <script>
				$("input").keyup( function () {
            var value = $(this).val();
            $("p").text(value);
        }).keyup();
		</script>
</body>

```

![https://images.velog.io/images/praconfi/post/d5e1e953-e546-4b58-9f8a-ab11ddff22cd/image.png](https://images.velog.io/images/praconfi/post/d5e1e953-e546-4b58-9f8a-ab11ddff22cd/image.png)

## Ajax

Asynchronous JavaScript and XML
자바스크립트를 이용해서 비동기식으로 서버와 통신하는 방식 XML, **json** 을 이용한다.
비동기 : 여러가지 일이 동시적으로 발생한다는 뜻으로 서버와 통신하는 동안 다른 작업을 할 수 있다는 의미다.

$.ajax(setting) //jQuery를 이용한 ajax통신의 가장 기본적인 API
주요속성

- data : 서버에 전송할 데이터, 키/밸류 형식의 객체
- dataType : 서버가 리턴하는 데이터타입 (xml, json, script, html)
- type : (POST/GET)
- url : 데이터를 전송할 url
- success : ajax통신에 성공했을 때 호출될 이벤트 핸들러

```jsx
<body>
    <div id="result"></div>
    <input type="text" id="msg" />
    <input type="button" value="get result" id="getResult" />
    <script>
        $('#getResult').click( function() {
            $('#result').html('');
            $.ajax({
                url:'<http://opentutorials.org/example/jquery/example.jquery.ajax.php>',
                dataType:'json',
                type:'POST',
                data:{'msg':$('#msg').val()},
                success:function(result){
                    if(result['result']==true){
                      $('#result').html(result['msg']);
                    }
                }
            });
        })
    </script>
</body>

```
