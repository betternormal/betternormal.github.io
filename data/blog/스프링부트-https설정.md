---
title: '스프링부트 https 설정'
date: '2022-02-06'
tags: ['Spring', 'web']
draft: false
summary: '앱스토어에 어플을 올리기 위해서는 http가 아닌 https프로토콜을 이용해 통신을 해야 한다. http는 데이터를 암호화 하지 않고 송수신 하기 때문에 민감한 정보를 3자가 조회할 수 있는 위험성이 있다. http서버는 80번 포트를 사용하기 때문에 클라이언트는 80…'
---

# 스프링부트 https설정

앱스토어에 어플을 올리기 위해서는 http가 아닌 https프로토콜을 이용해 통신을 해야 한다.

http는 데이터를 암호화 하지 않고 송수신 하기 때문에 민감한 정보를 3자가 조회할 수 있는 위험성이 있다. http서버는 80번 포트를 사용하기 때문에 클라이언트는 80포트로 요청을 보낸다.

https는 http에 암호화가 추가된 프로토콜로 네트워크 상에서 제 3자가 내용을 볼 수 없으며, 443포트를 사용한다.

## 설정 순서

## 1. https인증과정에 필요한 인증서를 스프링부트 서버 내에 옮긴다.

![스크린샷 2022-01-17 11 10 28](https://user-images.githubusercontent.com/87598545/149700521-f30fccb9-0419-4e0d-8f49-3035707dc92b.png)

## 2. 설정파일에 서버의 ssl관련 설정을 적고, 인증서의 경로와 비밀번호를 적는다

- 프로젝트내에서 resources 폴더를 참조하기 위해 classpath: 를 경로앞에 적는다
- https프로토콜은 443포트를 사용하기 때문에 해당 포트를 적어둔다.

![스크린샷 2022-01-17 11 12 13](https://user-images.githubusercontent.com/87598545/149700562-60d1a449-839c-4857-88a8-d4b67b8a48c6.png)

## 3. AWS에 instance를 생성하고, Route53을 통해 도메인이름을 서버에 연동시킨다.

사용하는 인증서가 .tlogin.net의 멀티인증서이기 때문에 SUBDOMAIN.tlogin.net의 형식으로 도메인을 만든다.

## 4. AWS보안규칙과 해당 instance내 방화벽 설정을 통해 외부에서 443 포트로 접속가능하도록 설정

## AWS

EC2 > Security Groups > Edit inbound rules  
ipv4와 ipv6주소로 들어오는 모든요청 허용설정

![스크린샷 2022-01-17 11 35 49](https://user-images.githubusercontent.com/87598545/149700748-0394844b-e498-424b-9ff2-da774239f2f4.png)
![스크린샷 2022-01-17 11 35 33](https://user-images.githubusercontent.com/87598545/149700753-afef01bb-4142-4725-ba5a-b1839cc53587.png)

## WINDOWS

제어판 > Windows 방화벽 > 고급 설정 > 인바운드 규칙

![스크린샷 2022-01-17 11 38 13](https://user-images.githubusercontent.com/87598545/149700591-2b368679-6c0f-4cff-8f35-3a51fea5c40c.png)
위 작업후 새로 생성된 도메인을 https로 접속가능한지 테스트 해본다
