---
title: 'Dart syntax'
date: '2021-11-02'
tags: ['Flutter']
draft: false
summary: '1. runtimeType을 활용해 타입 확인 2. if를 활용해 타입 확인 - is: 같은 타입이면 true - is!: 다른 타입이면 true 변수명 앞에 를 붙이면 외부에서 접근이 불가능하다 변하지 않아야 하는 값은 상수로 선언후 사용된다. final키워드가 사용…'
---

> Dart언어의 특징
>
> - type을 지원
> - type추론을 지원
> - 싱글스레드로 비동기방식 지원
> - UI에 최적화된 언어
> - 동시성을 지원하지만, 완벽하게 격리됨(isolate)을 보장
> - 스프레드 연산자 지원
> - 배열을 없고, 컬렉션이 존재

### 주석

```dart
// comment

/*
  multi line comment
*/

/// document comment

///메서드나 클래스 정의 위에 작성하면 dartdoc과 같은 문서생성도구로 문서가 자동생성된다
```

### 변수

```dart
int num = 10;
double num2 = 20.0;
String name = 'benKim';
bool isTrue = true;

// dart는 타입추론을 지원하기 때문에 var로 선언후 사용가능
var i = 10; // int
var s = 'hello'; // String

// dart는 정적, 동적 타입을 지원한다. 하지만 동적타입을 쓰면 정적타입 언어로서의 장점이 떨어지게 된다

dynamic a; // dynamic, 선언후 타입 변경 가능
var a; // dynamic, 선언후 타입 변경 불가

```

### 타입 확인

1. runtimeType을 활용해 타입 확인

```dart
int n1 = 1;
print('정수타입: ${n1.runtimeType}');
```

2. if를 활용해 타입 확인

- is: 같은 타입이면 true
- is!: 다른 타입이면 true

```dart
int a = 10;
if(a is int) {
  //true
}
String text = "hello";
if(text is! int) {
  // true
}
```

### 접근지정자

변수명 앞에 \_를 붙이면 외부에서 접근이 불가능하다

```dart
// person.dart
class Person {
  String name;
  int _age;

  void addOneYear() {
    _age++;
  }
}

// main.dart
import 'person.dart'
var person = Person();
person._age = 10 // Error !
```

### 상수

변하지 않아야 하는 값은 상수로 선언후 사용된다. final키워드가 사용된다.

```dart
final name = 'benKim';
name = 'leeKim'; // Error
```

### final vs. const

둘다 상수를 선언하는 키워드이다. 차이점이 있다면 final은 `런타임`에 값이 초기화 되지만, const는 `컴파일` 시점에 초기화된다.

### 산술연산

assert() 함수는 계산결과가 참인지 검사하는 함수이다

```dart
assert(2 + 3 == 5);
assert(5 - 2 == 3);
assert(3 * 5 == 15);
assert(5 / 2 == 2.5);
assert(5 ~/ 2 == 2); // 몫을 구한다
assert(5 % 2 = 1); // 나머지를 구한다
```

### 익명함수

이름이 없는 익명함수를 정의해 사용할 수 있다

```dart
// (매개면수) {동작 혹은 반환값}
(number) {
  return number % 2 ==0;
}
```

### 람다식

함수를 하나의 식으로 표현한다

```dart
// (매개면수) => 동작 혹은 반환값
(number) => number % 2 ==0;
```

### 선택매개변수

- Dart는 오버로딩이 없다. 대신 선택적 매개변수 방식을 사용한다
- `오버로딩:` 같은이름의 함수를 여러개 정의하는것, 이 때 함수 구분을 위해 매개변수의 타입, 개수, 순서를 다르게 한다
- 함수정의에서 {}로 감싼 매개변수는 선택적으로 사용할 수 있다
- 값이 들어오지 않을 경우, 생성자에서 기본값을 정의할 수도 있다

```dart
void something({String name, int age = 1}) {}

void main() {
  something(name: '홍길동', age: 10);
  something(name: '홍길동');
  something(age: 10);
  something();
}
```

### cascade syntax

- `..` 해당 기호는 캐스케이드(..)라고 부르는 Dart 언어의 Syntax
- cascade 구문를 이용해 객체를 변수로 전달하면서, 객체가 가진 멤버에 접근or 함수를 호출할 수 있다

```dart
class Chef {
  String name;
  Chef(this.name);
  void cook() {
    print("요리시작");
  }
}

void main() {
  Chef c1 = Chef("kim")..cook();
  print("요리사이름: ${c1.name}");
}

// 결과
// 요리시작
// 요리사이름: kim

// Before cascade syntax
var button = querySelector('#confirm');
button.text = 'Confirm';
button.classes.add('important');
button.onClick.listen((e) => window.alert('Confirmed!'));

// After cascade syntax
querySelector('#confirm')   // 오브젝트를 얻는다.
..text = 'Confirm'          // 얻은 오브젝트의 멤버를 .. 문법을 이용해 바로 사용
..classes.add('important')  // 얻은 오브젝트의 멤버를 .. 문법을 이용해 바로 사용
..onClick.listen((e) => window.alert('Confirmed!'));
```

### 컬렉션

List, Map, Set이 있다

1. List

- 데이터의 중복이 가능하고, 순서가 있는 자료를 담는 컬렉션
- 자료는 순차적으로 index를 생성하며 쌓이게 된다
- <> 제네릭타입을 사용한다

```dart
List<String> items = ['a', 'b', 'c'];
```

1. Map

- Key와 value의 쌍으로 이루어진 컬렉션
- List는 index로 값을 찾지만, Map은 key로 값을 찾는다

```dart
var myMap = {
  'a': 1,
  'b': 2,
}
```

3. Set

- 집합을 표현하는 컬렉션
- 중복을 허용하지 않는다
- List와 다르게 순서가 없다

```dart
var mySet = {'apple', 'banana'};
```

### 스프레드 연산자

- 컬렉션을 하나의 단위로 쪼개는 연산자, 컬렉션안에 컬렉션을 넣을 때 사용됨
- 컬렉션을 깊은복사 할때 사용됨

```dart
// 깊은복사
var list = [1, 2, 3];
ver newList = [...list];

// Map을 포함하고 있는 컬렉션 깊은복사
var listWithMap = [{"id": 1}, {"id": 2}];
var newList = listWithMap.map((item) => {item}).toList();

// 컬렉션에 데이터 추가
var items = ['a', 'b'];
var items2 = [...items, 'c']; // ['a', 'b', 'c']

// 컬렉션의 일부 데이터 수정
// ...user 이후에 같은 키값을 추가하면 덮어쓰고, 아니면 추가한다
var list = [
  {"id": 1, "password":1234},
  {"id": 2 "password":1234} ,
]

var newList = list.map((user) => user["id"] === 2 ? {...user, "password": 5555} : user)
```

### map함수

반복되는 값을 각각 변형하기 위해 사용된다

```dart
List<String> chobab = ["새우초밥","광어초밥","연어초밥"];
chbobMap = chobab.map((item) => "간장_$item");
print(chbobMap);
// 결과
// ["간장_새우초밥","간장_광어초밥","간장_연어초밥"]
```

### where

- 조건을 필터링할 때 사용한다
- 특정데이터를 추출, 삭제할 때 많이 사용된다

```dart
final items = [1, 2, 3, 4, 5];
items.where((e)=> e % 2 == 0).forEach(print) // 2, 4
```

### any

리스트에 특정 조건을 만족하는 요소가 있는지 검사

```dart
final items = [1, 2, 3, 4, 5];
items.any((e) => e % 2 == 0); // true
```

### reduce

반복요소를 줄여가면서 결과를 만들 때 사용

```
final items = [1, 2, 3, 4, 5];
items.reduce((e, v) => max(e, v)); // 5
```

### toList

다트에서 함수형 프로그래밍을 지원하는 함수들은 대부분 Iterable<T>라는 인터페이스 타입 인스턴스를 반환한다.  
하지만 사용할 때는 리스트형태로 변환해야 하는 경우가 많아 리스트로 저장해야 하는경우 사용된다

```
final items = [1, 2, 3, 4, 5];
items.where((e)=> e % 2 == 0).toList();
```

### toSet

리스트에 중복되는 데이터들 제거하고 싶을때 사용된다.

```dart
final items = [1, 2, 3, 4, 5];
items.where((e)=> e % 2 == 0).toSet().toList();
```

### null처리(?. , ??)

값이 null인 객체에 접근해 조작하면 프로그램은 에러를 내면서 중지하게 된다.  
객체 접근시 null을 확인후 null인경우 바로 null을 반환시키는 문법이다

```dart
name?.length // name이 null이 아난경우 length출력, null인경우 null반환
name ?? "bkkim" // name이 null일 경우 "bkkim" 반환
name?.length ?? 0 // name이 null인경우 0 반환, 아닌경우 length 반환
```
