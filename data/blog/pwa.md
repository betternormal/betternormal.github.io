---
title: 'PWA'
date: '2021-07-12'
tags: ['pwa', 'web']
draft: false
summary: '1. https 연결 2. 파일 업로드 권한 1. Web push - Service Worker: 웹페이지와 별개로 브라우저의 백그라운드에 등록되어 실행되는 스크립트. 사용자가 웹사이트를 떠나거나 브라우저를 종료시켜도 동작한다. 웹푸시, 캐싱등 기능제공 - 클라우드 메…'
---

# PWA(Progressive Web App)

```
- Progressive Web Apps are experiences that combine the best of the web and the best of apps
- 웹과 네이티브 앱의 기능 모두의 이점을 갖도록 다양한 특정기술을 사용해 네이티브 앱과 같은 UX를 느낄 수 있게 개발된 웹앱이다.
- 빌드와 설치, 스토어 등록이 불필요한 웹의 장점을 가지고 있고, 앱 아이콘추가 푸시알람 그리고 오프라인 환경 접속 등.. 앱의 장점도 가지고 있다.
- 단점으로는 오래된 브라우저에는 지원되지 않고 android와 ios의 지원범위가 다르다.
```

### **요구사항**

1. https 연결

2. 파일 업로드 권한

### **주요기능**

1. Web push

- Service Worker: 웹페이지와 별개로 브라우저의 백그라운드에 등록되어 실행되는 스크립트. 사용자가 웹사이트를 떠나거나 브라우저를 종료시켜도 동작한다. 웹푸시, 캐싱등 기능제공

- 클라우드 메시징 서비스: 푸시알람을 보내는 중개서버. 애플리케이션 서버는 기존과 동일하게 로직을 처리하고 푸시알람을 보내는 중개서버는 따로둔다. 중개서버는 node.js로 직접 만들수도있지만 주로 구글의 파이어베이스를 이용한다.

- IE제외한 모든브라우저 가능( IE도 가능할수는 있는데 작업이 많아 진다고 함 )
- push내용: 아이콘, 메세지, 사진, 특정기능버튼 (소리나 진동도 가능- 모바일 한정)

2. 앱 아이콘 추가
   manifest추가
   크기는 128x128, 144x144, 152x152, 192x192, 256x256, 512x512로 제작권장 ( [Maskable.app editor](https://maskable.app/editor) )
3. 백그라운드 동기화
   동작중 네트워크가 끊겨도 다음접속시 이어서 수행
4. 오프라인 캐싱
   오프라인 환경에서 동작
5. 네이티브앱 내 웹뷰로 동작여부

   Android: 가능
   ios: 앱스토어 등록 불가, 앱스토어 가이드라인에 웹뷰wrapper는 그들이 원하지 않는 앱이라고 간주해서 앱스토어 등록 거절한다고함

   [https://www.reddit.com/r/iOSProgramming/comments/d4amsu/is_it_possible_to_build_a_native_wrapped_ios_app/f09f8or/](https://www.reddit.com/r/iOSProgramming/comments/d4amsu/is_it_possible_to_build_a_native_wrapped_ios_app/f09f8or/)

## ref..

- 미디엄

[https://euncho.medium.com/pwa-코드랩-가이드라인-597049b2df40](https://euncho.medium.com/pwa-%EC%BD%94%EB%93%9C%EB%9E%A9-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8-597049b2df40)

- **Progressive Web App training**

[https://web.dev/new-pwa-training/](https://web.dev/new-pwa-training/)
[https://web.dev/progressive-web-apps/#i18n.paths.progressive_web_apps.topics.introduction](https://web.dev/progressive-web-apps/#i18n.paths.progressive_web_apps.topics.introduction)

- 한국어 블로그

[https://geundung.dev/85?category=800492](https://geundung.dev/85?category=800492)
[https://marshall-ku.com/web/tips/pwa를-스토어에-출시하기](https://marshall-ku.com/web/tips/pwa%eb%a5%bc-%ec%8a%a4%ed%86%a0%ec%96%b4%ec%97%90-%ec%b6%9c%ec%8b%9c%ed%95%98%ea%b8%b0)
[https://marshall-ku.com/web/tips/웹-사이트를-pwa로-업데이트하기](https://marshall-ku.com/web/tips/%EC%9B%B9-%EC%82%AC%EC%9D%B4%ED%8A%B8%EB%A5%BC-pwa%EB%A1%9C-%EC%97%85%EB%8D%B0%EC%9D%B4%ED%8A%B8%ED%95%98%EA%B8%B0)

- MDN문서

[https://developer.mozilla.org/ko/docs/Web/Progressive_web_apps/Re-engageable_Notifications_Push](https://developer.mozilla.org/ko/docs/Web/Progressive_web_apps/Re-engageable_Notifications_Push)

- - CRA에 서비스워커 적용

[https://so-so.dev/web/service-worker/](https://so-so.dev/web/service-worker/)
