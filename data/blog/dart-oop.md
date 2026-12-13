---
title: 'Dart OOP'
date: '2021-11-15'
tags: ['Flutter']
draft: false
summary: '실제로 Dart에서 어떤 class를 만들던, Object라는 클래스를 상속받아 때문에 Object Orient하다. class내에 속성(property)과 기능(method)를 정의한 뒤, instance를 만들어 사용한다. class는 설계서이고, instance는…'
---

> OOP(Object Oriented Programming)는 클래스를 이용해 프로그래밍 하는 개발 방법론이다.  
> 실제로 Dart에서 어떤 class를 만들던, Object라는 클래스를 상속받아 때문에 Object Orient하다.  
> class내에 속성(property)과 기능(method)를 정의한 뒤, instance를 만들어 사용한다.  
> class는 `설계서`이고, instance는 `결과물`이다

# Constructor, Instance

```dart
class Idol {

	// immutable한 프로그래밍이 좀더 신뢰도가 높기에 final변수를 선호한다
  final String name;
  final List<String> members;

	// 클래스이름이 constructor가 되고 괄호 안에 변수를 받는다
  Idol(String name, List<String> members)
      : this.name = name,
        this.members = members;

  // [축약형, positional parameter]
  Idol(this.name, this.members);

  // [축약형, named parameter]
  Idol({required this.name, required this.members});
  Idol apink = (name='에이핑크', members = ['a', 'b', 'c']);

	// [named constructor]
	Idol.fromList(List values)
      : this.members = values[0],
        this.name = values[1];

	// [const constructor]
	const Idol(this.name, this.members);
}

void main() {

	// Dart에서는 new keyword를 안넣어도 됨
  Idol bts = Idol('BTS', ['1', '2', '3',]);

	// named constructor
	Idol bts = Idol.fromList([
    ['A', 'B', 'C'],
    '하하하',
  ]);

	// const constructor로 생성된 instance의 속성값이 같다면 같은 객체로 인식한다
	// 중복되는 객체를 없애, flutter의 효율을 높인다
	Idol bts2 = const Idol('BTS', ['A', 'B', 'C']);
	Idol bts3 = const Idol('BTS', ['A', 'B', 'C']);
	print(bts2 == bts3); // true

}
```

# Getter, Setter

setter를 사용하면 final키워드를 사용할 수 없다 ⇒ immutable하지 않게되어, 잘 사용하지는 않는다

setter에는 하나의 파라메터만 들어간다

method와 setter는 같은역할이지만 뉘앙스가 약간 다르다.

setter는 간단한 조작, method는 로직이 들어간 경우

```dart
void main() {

  Men me = Men('Ben', 'Kim');
  print(me.firstName); // Ben

  me.firstName = 'Benjamin';
  print(me.firstName); // Benjamin
}

class Men {
  String _firstName;
  String _lastName;
  Men(this._firstName, this._lastName);

  String get firstName {
    return _firstName;
  }
  String get lastName{
    return this._lastName;
  }

  set firstName(String name) {
    this._firstName = name;
  }
  set lastName(String name) {
    this._lastName = name;
  }
}
```

# private, static

- variable 앞에 private키워드(\_)를 붙이면 private변수가 되어, 해당 클래스 바깥에서 접근할 수 없다
- class앞에 private키워드(\_)를 붙이면 해당 파일 바깥에서 이 class에 접근할 수 없다
- static변수는 class에 귀속된다, 어떤 instance이던 같은값을 가지게 된다.
- static method, static variable은 instance생성 없이 접근 가능하다

# Inheritance

상속받으면 부모의 모든 속성, 메소드를 받을수 있다

자식은 자식클래스 타입이기도 하고, 부모 class와도 같은 타입이다

```dart
class Idol {
  String name;
  int membersCount;
  Idol({required this.name, required this.membersCount});
}

// super()는 부모클래스의 생성자를 의미
class BoyGroup extends Idol {
  BoyGroup(String name, int membersCount)
      : super(name: name, membersCount: membersCount);
}

// Type comparison
void main() {
  BoyGroup bts = BoyGroup('BTS', 7);
  print(bts is Idol); // True
  print(bts is BoyGroup); // True
}

```

### Method overriding

메소드의 시그니처가 완전히 같으면 해당 메소드를 덮어쓰게된다

클래스 내부에서 같은이름의 변수가 없으면 this.은 생략해도 된다

```dart
class TimesTwo {
  final int number;
  TimesTwo(this.number);

	// method
  int calculate() {
    return number * 2;
  }
}

// override
class TimesFour extends TimesTwo {
  TimesFour(int number) : super(number);

  @override
  int calculate() {
    return number * 4;
  }

	// using parent's method
	// can call parent's method by using 'super' keyword
  int calculate() {
    return super.calculate() * 2;
  }

	// wrong case
  int calculate() {
    return this.calculate() * 2;
  }
}
```

# Interface

일종의 규격을 강제하는 역할

abstract class 키워드로 실수로 instance를 막는 상황을 막을 수 있다. method의 body를 지워도 된다

```dart
// interface
abstract class IdolInterface {
  String name;
  IdolInterface(this.name);

  void sayName();
}

class BoyGroup implements IdolInterface {
  String name;
  BoyGroup(this.name);

  void sayName() {
    // implements
    print('제이름은 $name입니다');
  }
}
```

# Generic

class property의 type을 외부에서 받을 때 사용

클래스 이름 옆에 어떤 키워드나 넣어도됨

```dart
void main() {
	Lecture<String> lecture = Lecture('123', '강의이름');
  Lecture<int> lecture2 = Lecture(123, '강의이름');
  lecture.printIdType;
  lecture2.printIdType;
}

class Lecture<T> {
	final T id;
	final String name;

	Lecture(this.id, this.name);

	void printIdType() {
		print(id.runtimeType);

	}
}

// multi
class Lecture2<T, X> {
	final T id;
	final X name;

	Lecture2(this.id, this.name);

	void printIdType() {
		print('${id.runtimeType} and ${id.runtimeType}');

	}
}
```

# Map -> Class

맵을 클래스로 변경  
맵은 자유도가 너무 높기 때문에 데이터에 대한 신뢰도가 떨어진다  
class로 값에 type, nullable한 규약을 지정해, 데이터의 신뢰도를 높일 수 있다  
결과적으로 프로그램에서 흐르는 데이터에서 나오는 에러를 줄일 수 있다

```dart
void main() {

// 맵에 key가 있는지 확실히 모르기때문에 bang operator ! 를 붙여줘야 한다
// 받은 데이터를 클래스로 변환해두지 않으면 매번 !을 해야한다
final parsedPeople = people.map((x) => Person(name: x['name']!, group:x['group']!));
final parsedPeopleWhere = people.map((x) => Person(name: x['name']!, group:x['group']!)).where((x) => x.group == 'BTS');
}

List<Map<String, String>> people = [
  {
    'name': '제니',
    'group': '블랙핑크',
  },
  {
    'name': '로제',
    'group': '블랙핑크'
  },
  {
    'name': 'RM',
    'group': 'BTS'
  }
];

class Person{

  final String name;
  final String group;

  Person({required this.name, required this.group});
}
```

# Object class

클래스를 만들자마자 자동적으로 Object class르르 상속하게 되며, 4가지의 메

.hashCode, .toString(), .runtimeType, .noSuchMethod()

```dart
class Test{}
Test test = Test();
class Test extends Object {}
```

## Ref

- [ref](https://www.youtube.com/watch?v=7e80Il_7Z70&ab_channel=%EC%BD%94%EB%93%9C%ED%8C%A9%ED%86%A0%EB%A6%AC)
