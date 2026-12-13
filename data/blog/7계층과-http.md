---
title: '7계층과 HTTP'
date: '2021-05-23'
tags: ['Network']
draft: false
summary: 'www에서 쓰이는 핵심 프로토콜로, 문서의 전송을 위해 쓰이며, 거의 모든 웹어플리케이션에서 쓰이고 있다(음성, 화상 등 여러종류의 데이터를 MIME으로 정의하여 전송 가능) - Request / Response에 기반하여 서비스 제공 1.0버전은 한번의 요청/응답 후…'
---

## HTTP(HyperText Transfer Protocol)

- www에서 쓰이는 핵심 프로토콜로, 문서의 전송을 위해 쓰이며, 거의 모든 웹어플리케이션에서 쓰이고 있다(음성, 화상 등 여러종류의 데이터를 MIME으로 정의하여 전송 가능)
- Request / Response에 기반하여 서비스 제공

## HTTP/1.0

![스크린샷 2022-05-23 오후 3.00.14.png](/static/assets/imgs/2021-05-23/http1.0.png)

1.0버전은 한번의 요청/응답 후 연결을 끊는다

연결수립 ⇒ 동작 ⇒ 해제

매번 연결과 해제를 하기 때문에 통신부하가 발생한다(하나의 url은 한번의 TCP연결)

## HTTP/1.1

![스크린샷 2022-05-23 오후 3.00.41.png](/static/assets/imgs/2021-05-23/http1.1.png)

1.1버전은 모든요청/응담 후 연결을 끊는다

1.0과 호환가능

Client의 요청이 많을경우 Pipeline형식의 Request / Response제공(연속적인 응답)

1.0과 달리 하나의 서버 ip주소에 여러 website가 연결가능

Cache사용, Data압축 가능

# Request protocol

![스크린샷 2022-05-23 오후 3.02.21.png](/static/assets/imgs/2021-05-23/requestProtocol.png)

## Request line

![스크린샷 2022-05-23 오후 3.03.09.png](/static/assets/imgs/2021-05-23/requestLine.png)

- 요청타입
  method(get, post, put, delete…)
  GET과 POST는 같은 역할을 할수 있지만 데이터의 공개가능 여부에 따라 구분되어 사용된다.
  GET은 URI에 데이터를 포함시키고, POST는 body에 포함시킨다(https를 이용해 body의 데이터를 가린다)
- URI
  `scheme://host[:port][/path][?query]`
  인터넷 상에서 특정 자원을 나타내는 유일한 주소
  서버에 있는 자원의 주소와 `보내려는 데이터값`을 포함한다
- HTTP 버전
  1.1

# Response protocol

![스크린샷 2022-05-24 오후 7.37.33.png](/static/assets/imgs/2021-05-23/responseProtocol.png)

## Status line

![스크린샷 2022-05-24 오후 7.37.55.png](/static/assets/imgs/2021-05-23/resStatusLine.png)

- 상태코드 대분류

![스크린샷 2022-05-24 오후 7.38.25.png](/static/assets/imgs/2021-05-23/statueCode.png)

# Header

## 일반헤더(일반적인 정보를 담고있다)

![스크린샷 2022-05-24 오후 7.41.32.png](/static/assets/imgs/2021-05-23/normalHeader.png)

## 요청헤더

![스크린샷 2022-05-24 오후 7.42.03.png](/static/assets/imgs/2021-05-23/reqHeader.png)

- `User-Agent`를 통해 모바일인지, PC인지, 운영체제 및 브라우저 정보를 알 수 있다

## 응답헤더

![스크린샷 2022-05-24 오후 7.43.21.png](/static/assets/imgs/2021-05-23/resHeader.png)

- Server: 웹서버가 어떤종류인지 알려준다. 정보보호를 위해 노출시키지 않을 수도 있다
