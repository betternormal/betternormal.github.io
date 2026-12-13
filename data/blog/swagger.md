---
title: 'swagger'
date: '2021-11-18'
tags: ['Spring']
draft: false
summary: '직접 수기로 작성하는 경우 오탈자가 있을 수 있고 이는 큰 문제를 야기한다. API가 수정되는 경우에도 명세서 업데이르를 잊으면 명세서를 보고 작업중인 FE개발자나 다른 개발자들과의 인터페이스에서 오류가 생길 수 있다. 이를 도와주는 API 문서 자동화 툴이 SWAGG…'
---

# swagger

> API를 개발하고 해당 API명세서를 공유해야 하는 경우 사용하는 툴이다.  
> 직접 수기로 작성하는 경우 오탈자가 있을 수 있고 이는 큰 문제를 야기한다.  
> API가 수정되는 경우에도 명세서 업데이르를 잊으면 명세서를 보고 작업중인 FE개발자나 다른 개발자들과의 인터페이스에서 오류가 생길 수 있다.  
> 이를 도와주는 API 문서 자동화 툴이 SWAGGER이다.  
> 문서 생성 뿐만 아니라 API 문서 UI에서 직접 API 테스트로 할 수 있다.

1.  **의존성 추가**
    웹 화면에서 API를 보려면 swager-ui를 추가해야 한다

        ```java
        // tradeTalk/build.gradle

        // Swagger 2
        implementation group: 'io.springfox', name: 'springfox-swagger2', version: '2.9.2'
        implementation group: 'io.springfox', name: 'springfox-swagger-ui', version: '2.9.2'
        ```

2.  **설정파일 작성**

    ```java
    // tradetalk/config/Swagger2Config.java

    package com.loginnw.tradetalk.config;
    import org.springframework.context.annotation.Bean;
    import org.springframework.context.annotation.Configuration;
    import org.springframework.http.HttpHeaders;
    import springfox.documentation.builders.ApiInfoBuilder;
    import springfox.documentation.builders.ParameterBuilder;
    import springfox.documentation.builders.PathSelectors;
    import springfox.documentation.builders.RequestHandlerSelectors;
    import springfox.documentation.schema.ModelRef;
    import springfox.documentation.service.ApiInfo;
    import springfox.documentation.service.Parameter;
    import springfox.documentation.spi.DocumentationType;
    import springfox.documentation.spring.web.plugins.Docket;

    import java.util.ArrayList;
    import java.util.List;

    @Configuration
    @EnableSwagger2
    public class Swagger2Config {

        private static final String API_NAME = "Trade Talk API";
        private static final String API_VERSION = "1.0";
        private static final String API_DESCRIPTION = "Trade Talk 서버 API 문서";

        @Bean
        public Docket api() {
            Parameter parameterBuilder = new ParameterBuilder() // API테스트 시 모든 API에 전역 파라메터 설정
                .name(HttpHeaders.AUTHORIZATION) // 모든 API테스트시 header에 "Authorization" 값 추가
                    .description("Access Tocken")
                    .modelRef(new ModelRef("string"))
                    .parameterType("header")
                    .required(false)
                    .build();

            List<Parameter> globalParamters = new ArrayList<>();
            globalParamters.add(parameterBuilder);

            return new Docket(DocumentationType.SWAGGER_2)
                    .apiInfo(apiInfo()) // API 문서에 대한 내용
                    .select()
                    .apis(RequestHandlerSelectors.basePackage("com.loginnw.tradetalk")) // Swagger를 적용할 package명 작성
                    .paths(PathSelectors.any()) // PathSelectors.any() 해당패키지 하위에 있는 모든 url에 적용, 특정 url만 선택 가능
                    .build();
        }

        private ApiInfo apiInfo() {
            return new ApiInfoBuilder()
                    .title(API_NAME) // API 이름지정
                    .version(API_VERSION) // API 버전
                    .description(API_DESCRIPTION) // API 설명
                    //.license("라이센스 작성")
                    //.licenseUrl("라이센스 URL 작성")
                    .build();
        }
    }

    ```

    - apis: API 문서를 만들어줄 범위를 지정한다
    - paths: API 의 URL 경로를 지정할 수 있다.
      paths(PathSelectors.ant("api/v1/\*\*")) 와 같이 하면 http://localhost/api/v1/ 하위 경로를 가지는 API에 대해 문서를 생성해준다.

3.  **API 작성**

    ```java
    // tradetalk/controller/MainController.java

    @RestController // 컨트롤러를 JSON을 반환하는 컨트롤러로 만들어준다. 이전방식에 @ResponseBody를 각 메소드마다 선언했던것을 한번에 처리해준다
    @RequestMapping(value = "/api")
    public class MainController {

        @Resource(name = "mainService")
        private MainService mainService;

        // 모니터링 엔드포인드
        @GetMapping(value="/health")
            @ApiOperation(value = "API run 모니터링", notes = "API서버가 동작중인지 체크한다")
        public String health(){
            return "Hello World";
        }

        // 서버 접속 확인용
        @GetMapping(value="/test")
        public String Hello(){
            return "Hello";
        }

        // dto 테스트코드
        @GetMapping(value="/test/dto")
        public HelloResDto helloDto(@RequestParam("name") String name, @RequestParam("amount") int amount) {
            return new HelloResDto(name, amount);
        }

        ...

    }
    ```

    - ApiOperation 어노테이션으로 API에 대한 간단한 정의와 설명을 적을 수 있다

    ![스크린샷 2021-11-16 15 32 18](https://user-images.githubusercontent.com/64571546/143769856-8b6fdd2f-92fa-4c13-a063-c5e1fdec48a9.png)

    - 서버의 API들을 http method마다 다른색으로 정리해준다

    ![스크린샷 2021-11-16 15 41 58](https://user-images.githubusercontent.com/64571546/143769870-a5c322d0-3c95-45c6-942f-a9e239e1363b.png)

    - swagger ui 웹상에서 요청을 보낼수도 있다.

### 참고

[https://www.baeldung.com/spring-boot-swagger-jwt](https://www.baeldung.com/spring-boot-swagger-jwt)

[https://kim-jong-hyun.tistory.com/49](https://kim-jong-hyun.tistory.com/49)
[https://memostack.tistory.com/17#toc3.%20Swagger2%20Config%20%EC%84%A4%EC%A0%95](https://memostack.tistory.com/17#toc3.%20Swagger2%20Config%20%EC%84%A4%EC%A0%95)
[https://kimyhcj.tistory.com/363](https://kimyhcj.tistory.com/363)
