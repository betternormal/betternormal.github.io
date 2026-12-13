---
title: 'Java'
date: '2020-11-03'
tags: ['Java']
draft: false
summary: '1. 대소문자가 구분되며 길이에 제한이 없다. 2. 예약어를 사용해서는 안된다 - true는 사용못하지만 True는 사용가능하다. 3. 숫자로 시작해서는 안된다. 4. 특수문자는 와 $만 허용된다. 5. char는 ''싱글'', string은 "더블" 정수형과 실수형의 경…'
---

## 변수 명명규칙

1. 대소문자가 구분되며 길이에 제한이 없다.
2. 예약어를 사용해서는 안된다 - true는 사용못하지만 True는 사용가능하다.
3. 숫자로 시작해서는 안된다.
4. 특수문자는 \_와 $만 허용된다.
5. char는 '싱글', string은 "더블"

## 변수의 타입

| Type    | comment       | size   |
| ------- | ------------- | ------ |
| boolean | true or false | 1 byte |
| char    | unicode       | 2 byte |
| short   |               | 2 byte |
| int     |               | 4 byte |
| long    |               | 8 byte |
| float   |               | 4 byte |
| double  |               | 8 byte |

**정수형과 실수형의 경우에는 여러개의 타입이 있지만 특별히 큰 값을 다루어야 하는 경우가 아니라면 int 와 float 을 사용한다**

실수표현은 기본적으로 double형식으로 취급하기 때문에 float형식을 표현할 때는 뒤에 f를 붙인다.

8개의 자료형 중 boolean을 제외한 7개의 기본형 간에는 서로 형변환이 가능하다.

## 선언 위치에 따른 변수의 종류

1. 인스턴스 변수
   클래스 영역에 선언되어 클래스의 인스턴스를 생성 할 때 만들어진다.
   사용하려면 먼저 인스턴스를 생성해야 한다. 인스턴스마다 고유한 값을 가져야 하는 경우 인스턴스 변수로 선언한다.
2. 클래스변수
   인스턴스변수 앞에 static을 붙이기만 하면 된다. 인스턴스마다 독립적인 저장공간을 갖는 인스턴스 변수와는 달리, 모든 인스턴스가 공통된 저장공간을 공유하게된다. 한클래스의 모든 인스턴스들이 공통적인 값을 유지해야하는 속성의 경우 클래스변수로 선언된다.
3. 지역변수
   메서드 내에 선언되어 메서드 내에서면 사용 가능하고, 메서드가 종료되면 소멸되어 사용 할 수 없게 된다. 지역변수가 선언된 블럭 내에서만 사용가능하며 블럭을 벗어나면 소멸되어 사용할 수 없다.
   지역변수는 반드시 사용하기 전에 초기화 해주어야 한다.(클래스, 인스턴스변수는 문제없다.)

## 객체지향이론

객체의 사전적인 정의는 '실제로 존재하는것' 이다.

프로그래밍에서의 객체는 클래스에 정의된 내용대로 메모리에 생성된 것을 뜻한다.

객체지향이론의 기본 개념은 실제 세계는 사물(객체)로 이루어져 있으며,

발생하는 모든 사건들은 사물간의 상호작용이다 라는 것이다.

객체지향 이론은 상송, 캡슐화, 추상화 개념을 중심으로 점차 구체적으로 발전되었다.

**객체지향 언어의 주요특징**

1. 코드의 재사용성이 높다.

- 새로운 코드를 작성할 때 기존의 코드를 이용하여 쉽게 작성할 수 있다.

2. 코드의 관리가 용이하다.

- 코드간의 관계를 이용해서 적은 노력으로 쉽게 코드를 변경할 수 있다.

3. 신뢰성이 높은 프로그래밍을 가능하게 한다.

- 제어자와 메서드를 이용해서 데이터를 보호하고, 올바른 값을 유지하도록 하며, 코드의 중복을 제거하여 코드의 불일치로 인한 오동작을 방지할 수 있다.

클래스는 '객체를 정의해놓은것' 또는 '객체의 설계도 또는 틀' 이라고 정의할 수 있다.

클래스는 객체를 생성하는데 사용되며, 객체는 클래스에 정의된 대로 생성된다. 실생활에서 예를 들면 제품설계도와 제품의 관계라고 볼 수 있다.

JDK(java development Kit)에서 많은 수의 유용한 클래스를 기본적으로 제공하고 있고, 이 클래스를 이용해서 프로그램을 보다 쉽게 작성할 수 있다.

## method

메서드는 어떤 작업을 수행하기 위한 명령문의 집합이다. 메서드를 작성하는 가장 큰 이유는 반복적으로 사용되는 코드를 줄이기 위해서다. 자주 사용되는 코드를 메서드로 작성해두고 필요한 곳에서 호출만 하면 된다. 코드의 양도 줄일 수 있고, 코드를 한곳에서만 관리할 수 있어 유지보수가 편리하다.

함수 리턴시 반환값이 있는경우 반환값은 메서드의 선언부에 정의된 반환타입과 일치하거나 반환타입으로 형변환 가능한 것이어야 한다.

## 상속

상속이란 기존의 클래스를 재사용하여 새로운 클래스를 작성하는 것이다. 상속을 통해서 클래스를 작성하면 보다 적은 양의 코드로 새로운 클래스를 작성할 수 있고, 코드를 공톡적으로 관리할 수 있다.

```java
class Child extends Parent {

}
```

## 오버라이딩과 오버로딩

오버라이딩 (overriding)

조상클래스로부터 상속받은 메서드의 내용을 변경하는 것을 말한다. 자식클라스 자신에 맞게 메소드를 변경해야 하는 경우가 많다.

오버로딩(over loading)
기존에 없던 새로운 메서드를 정의하는것

super는 자손클라스에서 조상클래스로부터 상속받은 멤버를 참조하는데 사용되는 참조변수이다.

## 접근제어자

- private - 같은 클래스 내에서만 접근가능
- default - 같은 패키지 내에서만 접근가능
- protected- 같은 패키지 내, 다른패키지의 자식클래스에서 접근가능
- public - 접근제한없음

## 다형성

여러가지 형태를 가질 수 있는 능력

조상클래스 타입의 참조변수로 자손클래스의 인스턴스를 참조할 수 있도록 하였다.

## 인터페이스

구현된것은 아무것도 없고 밑그림만 그려져있는 '기본설계도' 라고 할 수 있다.

## 예외처리

프로그램이 실행 중 어떤 원인에 의해서 오작동을 하거나 비정상적으로 종료되는 경우가 있는데 이런결과를 초래하는원인을 프로그램 에러 또는 오류라고 한다.

발생시점에 따라 컴파일 할때는 '컴파일에러' 와 프로그램 실행도중에는 '런타임에러'로 나뉜다.

오류는 에러와 예외 두가지로 구분할 수 있다.

예외처리란 프로그램 실행시 발생할 수 있는 예기치 못한 예외의 발생에 대비한 코드를 작성하는 것이며 목적은 예외의 발생으로 인한 실행중인 프로그램의 갑작스런 비정상 종료를 막고, 정상적인 실행상태를 유지할 수 있도록 하는것이다.

- 오류 : 프로그램 코드에 의해서 수습될 수 없는 심각한 오류
- 에러 : 프로그램 코드에 의해서 수습 될 수 있는 다소 미약한 오류

## VO(Value Object)

- 데이터 그 자체로 의미있는 것을 담고 있는 객체이다.
- DTO와 동일한 개념이나 차이점은 read-only속성 객체이다.

## DTO(Data Transfer Object)

- 전송되는 데이터의 컨테이너, VO와 동일하게 데이터를 저장하여 사용하는 부분에서 필요하다.
- VO와 비교하면 DTO는 같은 시스템에서 사용되는 것이 나닌 다른 시스템으로 전달하는 작업을 처리하는 객체이다.

[정리]

- VO : 사용되는 값이 객체로 표현되며, 값 변경이 없는 경우 사용된다.
- DTO : 데이터의 전송을 위한 객체이며, 비지니스 로직까지 담아서 사용하게 한다.

## main()

```java
public static void main(String[] args) {}
```

Java에서 main함수는 `시작점`의 역할을 한다. main을 실행하는데 있어 메인에서 다른 클래스 메소드 등을 호출해서 사용하게 되는데 main자체가 다른곳에서의 접근을 허용하지 않으면 문제가 생길수 밖에 없기 때문에 가장 넒은 범위로 접근을 허용하는 public을 사용하게 된다. public이 아닌 protected나 private으로 설정하면 타 클래스로부터 접근에 문제가 생겨 main으로서의 기능을 잃게 된다.

static을 명령어로 지정하는 이유는 프로그램이 시작되면서 따로 인스턴스하지 않아도 static으로 선언된것은 메모리에 호출되어지고 프로그램이 종료되는 시점까지 유지가 된다. 일반적으로 일정용도를 마친 후에는 메모리에서 삭제되는데 main은 프로그램 종료시까지 살아있어야 하기 때문에 static으로 선언한다.

void의 경우 메소드에 return값이 없다는 뜻인데 main은 프로그램의 시작과 끝이기 때문에 main이 종료된후에 반환되는 값은 의미가 없다. 어떤 값의 반환이 있다면 프로그램 종료전에 이루어져야 한다.

String[] args 이 명령어는 처음 프로그래밍 실행할때 외부에서 값을 배열형식으로 받아오기 위해 사용되는 것인데 이과정을 통해 프로그램 안 메모리에 저장할 공간을 미리 선언해 두는것이다.

## 주석

```java
    //한줄주석

    /*
    여러줄
    주석
    */

    /** 로 시작하는 주석은
    *JavaDoc주석이라고해서
    *자바의 문서를 만들 때 사용된다.
    */
```

## 세미콜론;

자바에서는 문장의 끝에 세미콜론을 사용하지 않으면 컴파일 에러가 발생한다.

표현식에는 붙이지 않는다. 세미콜론을 이용하여 여러개의 문장을 한줄에 표현할 수 있다.

## 상수의 데이터 타입

변수는 변하는 값을 의미한다. 그 대척점에 있는것이 상수이고 변하지 않는 값을 의미한다.

아래 코드에서 a는 변수이고 1은 상수이다

```java
int a = 1;
```

실수형은 기본적으로 double형을 채택한다.

```java
**float 과 double**

float a = 2.2; //에러

float a = 2.2F; // 명시적 지정으로 성공
```

정수형은 기본적으로 int형을 채택한다.

```java
long a = 2147483648; //에러

long a = 2147483648L; // 명시적 지정으로 성공

// 자바는 byte와 short타입에 대해서는 int형을 허용하기 때문에 오류 X
short a = 100;

byte a = 100;
```

## BigDecimal

Java에서 숫자를 정밀하게 저장하고 표현 할 수 있는 유일한 방법이다.

실수 타입중 가장 크기가 큰 double타입도 소수점의 정밀도에 한계가 있어 값이 유실될 수 있다.

돈과 소수점을 다룬다면 BigDecimal은 필수이다.

유일한 단점은 느린속도와 기존타입보다 조금 불편한 사용법이다.

**double의 문제점**

double타입은 내부적으로 수를 저장할 때 이진수의 근사치를 저장하기 때문에 사칙연산 후 다시 십진수로 표현하면서 분제가 발생한다. 하지만 BigDecimal타입은 내부적으로 수를 십진수로 저장하기 때문에 아주 작은수와 큰수의 연산에 대해 거의 무한한 정밀도를 보장한다.

기본상수

```java
// 자주 쓰이는 값은 상수로 정의
BigDecimal.ZERO //0
BigDecimal.ONE //1
BigDecimal.TEN //10
```

초기화

```java
// double타입을 그대로 초기화하면 기대값과 다른값을 가지게 된다
new BigDecimal(0.01); // 0.000000000000000000000000000002023244
// 문자열로 초기화하면 정상인식
new BigDecimal("0.01"); // 0.01

BigDecimal.valueof(0.01); // 위와 동일한 결과
```

기타 사칙연산에 대한 설명은 [여기서](https://jsonobject.tistory.com/466) 확인

## Type casting

데이터의 타입을 변경하는 것이다.

정수 200 (00000000 00000000 00000000 11001000)과

실수 200.0(01000011 01001000 00000000 00000000)은 전혀다른 bit값이다.

형식이 다른 데이터들을 연산하려면 데이터타입을 통일시켜야 한다.

**자동 형변환**

표현범위가 좁은 데이터 타입에서 넓은 데이터 타입으로의 변환만 허용된다.

```java
double a = 3.0f; // double타입이 float보다 더 많은 수를 표현할 수 있기 때문에 자동 형변환이 일어난다.
float a = 3.0; // 상수 3.0(기본 double형)을 표현범위가 적은 float에 넣으려고 하기 때문에 오류가 발생한다.
```

예시

```java
int a = 1;
float b = 1.0f;
double c = a + b; // a와b를 더하면서 float으로 형변환이 이뤄지고, C에 담기면서 double로 형변환 된다.
```

**명시적 형변환**

자동 형변환이 적용되지 않는 경우에는 수동으로 형변환을 해야한다.

```java
float a = 100.0; // 에러
int b = 100.0f; //에러

아래와 같이 수정하면 오류가 발생하지 않는다.

float a = (float)100.0;
int b = (int)100.1F; // 소주점 이하의 값은 손실된다.
```

## Class, instance

```java
Calculator c1 = new Calculator(); // Calculator라는 객체를 새로만들어서 c1이라는 변수(인스턴스)에 담았다. c1은 Calculator라는 객체를 담을 수 있는 데이터 형식을 갖고있는 변수이다.
```

```java
// 클래스와 인스턴스 예시
package org.opentutorials.javatutorials.object;

class Calculator{
		int left, right;

		public void setOprands( int left, int right){
				this.left=left;
				this.right=right;
		}

		public void sum() {
				System.out.println(this.left+this.right);
		}

		public void avg() {
				System.out.println((this.left+this.right)/2);
		}

public class CalculatorDemo {
	public static void main(string[] args){

			Calculator c1 = new Calculator();
			c1.setOprands(10, 20);
			c1.sum();
			c1.avg();

			Calculator c2 = new Calculator();
			c2.setOprands(20, 40);
			c2.sum();
			c2.avg();
		}
}
```

## 초기화와 생성자

위의 예시에서 setOprands함수로 left와 right의 값을 넣어주지 않고 sum()과 svg()를 실행시키려고 하면 문제가 발생한다. 이런 불편함을 줄이기 위해 left와 right인자를 입력하는 과정을 객체 생성과정에서 강제하면 사용자 입장에서 편리하다. 이와같이 객체가 가장 먼저 해야할일(초기화) 작업을 생성자(constructor)안에 넣어서 놓치지 않게 한다. 생성자는 클래스의 이름과 동일하며 클래스가 생성될 때 가장먼저 실행된다.

```java
class Calculator {
    int left, right;

    public Calculator(int left, int right) {
        this.left = left;
        this.right = right;
    }
...
```

- 값을 반환하지 않는다.
- 생성자의 이름은 클래스 이름과 동일하다.

## 상속

객체지향을 통해 얻고자 하는 목표중에 가장 중요한것은 재활용성이다.

상속은 물려준다 라는 의미다. 어떤 객체가 있을 때 그 객체의 변수와 메소드를 다른 객체가 물려받고, 새로운 메소드를 추가할 수도 있는 기능을 의미한다.

부모클래스를 상위 (super)클래스, 자식클래스를 (sub)클래스라고 표현하기도 한다.

상속을 통해 코드의 중복을 제거할 수 있고, 부모클래스를 개선하면 이를 상속받고 있는 모든 자식 클래스들에게 영향을 미치게되어 결과적으로는 유지보수가 쉬워진다.

```java
class CalculatorAddSubstract extends Calculator {
    public void substract() {   // 추가로 정의된 부분
        System.out.println(this.left - this.right);
    }
}

public class CalculatorDemo1 {

    public static void main(String[] args) {

        SubstractionableCalculator c1 = new SubstractionableCalculator();
        c1.setOprands(10, 20);
        c1.sum();
        c1.avg();
        c1.substract();
    }
```

## 파일 입출력(File, FileInputStream)

**입력**

```java
import java.io.File;

// 파일 객체 생성
File file = new File("C:/어딘가/경로") // 경로구분은 (/)나 (\\) 둘다 사용가능하다.
```

**출력**

```java
// FileinputStream은 inputStream을 상속받았으며 파일로부터 바이트로 입력받아, 바이트 단위로 출력 할 수 있는 클래스이다.

// File 의 위치를 인수로
FileInputStream ex1 = new FileInputStream("");
// 실제 파일 Object를 인수로
FileInputStream ex2 = new FileInputStream(new File(""));
```

**예시**

```java
package com.loginnw.test;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;

public class InputFilePrint {

    public static void main(String[] args) {

        FileInputStream input = null;
        try{
            // 화면에 표시하고자 하는 파일을 선택한다.
            File file = new File("c:\\example\\File\\test.txt");

            // FileInputStream 는 File object를 생성자 인수로 받을 수 있다.
            input = new FileInputStream(file);
            int i = 0;
            while((i = input.read()) != -1) {
                System.out.write(i);
            }
        } catch (IOException e) {
            System.out.println(e);
        } finally {
            try{
                // 생성된 InputStream Object를 닫아준다.
                input.close();
            } catch(IOException io) {}
        }
    }
}

```

- IO클래스 생성후에는 항상 close()로 닫아주어야 한다.
- isDirectory(): 폴더인 경우 true, 파일인 경우 false로 리턴
