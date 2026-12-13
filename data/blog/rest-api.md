---
title: 'REST API'
date: '2021-03-19'
tags: ['web']
draft: false
summary: '1. 정의 2. 구성요소 3. 규칙과 예시 REST(Representational State Transfer)란 소프트웨어의 아키텍쳐 중 하나로써 Web의 경우 HTTP프로토콜의 엔드포인트 구조를 구현할 때 적용된다. RESTful한 API는 요청의 모습 자체로 어떤 …'
---

### 목차

1. **정의**
2. **구성요소**
3. **규칙과 예시**

# 1. 정의

REST(Representational State Transfer)란 소프트웨어의 아키텍쳐 중 하나로써 Web의 경우 HTTP프로토콜의 엔드포인트 구조를 구현할 때 적용된다. RESTful한 API는 요청의 모습 자체로 어떤 동작이나 정보를 위한것인지 추론이 가능하다.

그리고 약속된 형식을 따라 만든 API는 다른 서비스에 활용할 때, 다른 개발자에게 인계될 때 학습이 용이해진다.

# 2. 구성요소

구성요소로는 **URI, HTTP method, HTTP status code**가 있다.

기본적으로 URI로 **자원을 표시**하고, HTTP method로 **행위를 표시**한다. 추가적으로 HTTP status code를 통해 **결과를 표시**한다.

상황에 따라 파라메터를 넘겨줘야 하는 경우가 있는데 이때 **Path paremeter**와 **Query string**이 사용된다.

# 3. 규칙과 예시

> 대원칙 2가지
>
> - **URI는 정보의 자원을 표현해야 한다(동사보다는 명사 사용)**
> - **HTTP method(GET, POST, PATCH or PUT, DELETE)로 자원에 대한 행위를 표현한다**

1. **URI는 정보의 자원을 표현해야 한다(동사보다는 명사 사용)**

   ```java
   /* Not recommended*/
   GET /members/read/1
   POST /members/update/1
   POST /members/delete/1

   /* Recommended*/
   GET /members/1
   PATCH /members/1
   DELETE /members/1

   ```

2. **HTTP method(GET, POST, PATCH or PUT, DELETE)로 자원에 대한 행위를 표현한다**

   |      | GET  | POST | PATCH    | PUT      | DELETE |
   | ---- | ---- | ---- | -------- | -------- | ------ |
   | 행위 | 조회 | 생성 | 부분수정 | 전체수정 | 삭제   |

3. **URI는 소문자로 작성한다( 대소문자에 의해 url이 구분되기 때문에 소문자로 통일한다 )**

   ```java
   /* Not recommended */
   /HOUSE/APARTMENT/

   /* Recommended */
   /houses/apartments
   ```

4. **URI의 마지막 문자로 '/' 를 사용하지 않는다**

   ```java
   /* Not recommended */
   /houses/apartments/

   /* Recommended */
   /houses/apartments
   ```

5. **URI가 길어질경우 '-'을 사용해 구분한다**

   ```java
   /* Recommended */
   http://api.test.com/users/post-commnets

   /* Not recommended */
   http://api.test.com/users/post_commnets
   ```

6. **Path parameter는 원하는 조건의 데이터, 혹은 하나의 데이터에 대한 정보를 받아올 때 사용될 수 있다**

   ```java
   GET products/1
   ```

7. **Query string은 정제된 데이터를 받아올 때 사용될 수 있다(filtering, sorting, searching)**

   ```java
   GET products?price=3000원&name=연필
   ```

8. **명확한 응답 상태코드를 사용한다 (상태코드만으로 어떤 에러인지 알 수 있다)**

   | 2XX | Success    | 클라이언트의 요청을 성공적으로 처리함              |
   | --- | ---------- | -------------------------------------------------- |
   | 200 | OK         |                                                    |
   | 201 | Created    | 새로운 리소스가 생겼다                             |
   | 202 | Accepted   | 요청은 정상이나 서버가 아직 요청을 완료하지 못했다 |
   | 204 | No Content | 요청은 정상이지만 컨텐츠를 제공하지는 않는다       |

   | 4XX | Client errors      | 클라이언트의 요청이 유효하지 않아 서버가 해당요청을 수행하지 않았다 |
   | --- | ------------------ | ------------------------------------------------------------------- |
   | 400 | Bad Request        |                                                                     |
   | 401 | Unauthorized       | 클라이언트가 인증이 안된경우                                        |
   | 403 | Forbidden          | 클라이언트가 권한이 없는경우                                        |
   | 404 | Not Found          | 요청한 자원이 존재하지 않는경우                                     |
   | 405 | Method Not Allowed | 요청이 허용되지 않는 메소드인 경우                                  |
   | 429 | Too Many Requests  | 클라이언트가 일정시간동안 너무 많은 요청을 보낸 경우                |

   | 5XX | Server errors | 서버 오류로 인해 요청을 수행할 수 없다 |
   | --- | ------------- | -------------------------------------- |
   | 500 | Server errors | 서버에 문제가 있을 경우                |

## 참고

[https://meetup.toast.com/posts/92](https://meetup.toast.com/posts/92)
[https://sanghaklee.tistory.com/57](https://sanghaklee.tistory.com/57)

[https://www.youtube.com/watch?v=iOueE9AXDQQ](https://www.youtube.com/watch?v=iOueE9AXDQQ)
