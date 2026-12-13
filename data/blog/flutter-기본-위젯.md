---
title: 'Flutter Widgets'
date: '2021-10-21'
tags: ['Flutter']
draft: false
summary: '플러터의 UI를 구성하는 모든 요소를 위젯이라 한다 위치나 크기 같은 속성 또한 위젯을 사용한다 - 웹에서의 div와 비슷하다 - 자식 위젯이 없는경우 최대한의 크기를 가지려 하는 속성이 있다 - 위젯이 기기의 상단에 의해 가려지는 경우 SafeArea위젯으로 감싸면 …'
---

플러터의 UI를 구성하는 모든 요소를 위젯이라 한다
위치나 크기 같은 속성 또한 위젯을 사용한다

# Container

- 웹에서의 div와 비슷하다
- 자식 위젯이 없는경우 최대한의 크기를 가지려 하는 속성이 있다
- 위젯이 기기의 상단에 의해 가려지는 경우 SafeArea위젯으로 감싸면 기기 안으로 내용이 들어온다
- padding 속성으로 자식위젯의 크기, 위치를 조정할 수 있다
- EdgeInsets으로 margin, padding을 조정한다(options: all, only, fromLTRB, symmetric)  
  ![Screenshot_20211013-113523](https://user-images.githubusercontent.com/64571546/138232817-3851d483-fd0a-48a1-8da5-db8e270c59fa.jpg)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: Container(
        color: Colors.red,
        width: 100,
        height: 100,
        padding: const EdgeInsets.all(8.0),
        margin: const EdgeInsets.all(8.0),
      ),
    );
  }
}
```

# Column

- 기본적으로 가능한 최대한의 길이를 가지려 한다 (mainAxiaSize로 설정가능)
- start와 end 배치, 요소간 너비 설정(mainAxiasAlignment로 설정가능)
- column 자식중 가장 너비가 큰 요소의 너비가 전체 너비가 된다
  - 자식중 width가 infinity가 있으면 전체 stretch되는 효과가 생긴다
- 좌우 stretch 속성을 Column위젯에 설정해도 같은 효과가 있다(crossAxisAlignment.stretch)
- children간의 간격은 SizedBox로 조절한다
  ![Screenshot_20211013-114442](https://user-images.githubusercontent.com/64571546/138233007-f79bb5fb-9490-4589-8910-b194cc47656c.jpg)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: Column(
        children: [
          Container(
            color: Colors.red,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.blue,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.green,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          )
        ],

      ),
    );
  }
}
```

# Row

![](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/9556154e-57b2-4e1d-a58e-43e1c1581278/Screenshot_20211013-114943.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211022%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211022T145319Z&X-Amz-Expires=86400&X-Amz-Signature=c0c32b0ceed73488d07f6b905d353a02fb632102a745a8f20d2ad0c329208147&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-114943.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: Row(
        // mainAxis는 위젯의 기본방향을 나타내며, Row는 오른쪽, Column은 아래쪽이 메인이다
        // crossAxis는 기본방향의 반대를 나타내며 Row는 아래쪽, Comumn은 오른쪽이 크로스이다.
        // spaceEvenly, spaceBetween, spaceAround는 자식간의 공간분배 설정이다
        mainAxisSize: MainAxisSize.max, // 가로로 꽉 채우기
        mainAxisAlignment: MainAxisAlignment.center, // 가로방향으로 가운데 정렬하기
        crossAxisAlignment: CrossAxisAlignment.center, // 세로방향으로 가운데 정렬하기
        children: [
          Container(
            color: Colors.red,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.blue,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.green,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          )
        ],

      ),
    );
  }
}
```

# Stack

![Stack](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/72f6630f-d852-4be5-9f9e-61ef5747ce2b/Screenshot_20211013-115419.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211025%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211025T090441Z&X-Amz-Expires=86400&X-Amz-Signature=d7e7b1ba9b417ee12f387d17197ee0ff0b751efe84ea6df3ccbc03923fc4b18a&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-115419.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: Stack( // Stack은 children중 나중에 작성한것들이 위로 올라오게 된다
        children: [
          Container(
            color: Colors.red,
            width: 140,
            height: 140,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.blue,
            width: 120,
            height: 120,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.green,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          )
        ],

      ),
    );
  }
}
```

# SingleChildScrollView

![SingleChildScrollView](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/87a98a64-4067-4e86-a96c-cd8ab048e1b5/Screenshot_20211013-163240.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211026%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211026T061106Z&X-Amz-Expires=86400&X-Amz-Signature=10d3ef1c5b00fc810ecab64dfe8967a1aa3fdb91be24d5fa46be41549f761c20&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-163240.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {
  final items = List.generate(100, (i) => i).toList();
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: SingleChildScrollView( // SingleChildScrollView는 자식으로 하나의 위젯을 가진다.
        child: ListBody( // 자식을 Column으로 할 경우 스크롤이 위젯에 한정되어 작동하기 때문에 전체화면 스크롤을 하려면 ListBody를 사용해야 한다
          children: items.map((i)=> Text('$i')).toList(),
        ),

      ),
    );
  }
}
```

# ListView + ListTile

![ListView + ListTile](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/37c7ad1b-5725-4866-8efb-e72f4b40e204/Screenshot_20211013-163858.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211026%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211026T061236Z&X-Amz-Expires=86400&X-Amz-Signature=87b8a94b8d9fee29cb2b0497012ff901c2b749af92093a12a02b6354c2bc6892&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-163858.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: ListView( // ListView는 리스트를 표시하는 위젯이다. SingleChildScrollView와 ListBody의 조합과 동일한 효과를 내지만 좀 더 리스트 표현에 최적화된 위젯이다
        scrollDirection: Axis.vertical,
        children: <Widget>[
          ListTile(
            leading: Icon(Icons.home), // 왼쪽
            title: Text('Home'), // 중앙
            trailing: Icon(Icons.navigate_next), // 오른쪽
            onTap: () {}, // 탭 이벤트
          ),
          ListTile(
            leading: Icon(Icons.event),
            title: Text('Event'),
            trailing: Icon(Icons.navigate_next),
            onTap: () {},
          ),
          ListTile(
            leading: Icon(Icons.camera),
            title: Text('Camera'),
            trailing: Icon(Icons.navigate_next),
            onTap: () {},
          )
        ],

      ),
    );
  }
}
```

# GridView

![GridView](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/048526f0-96fb-42ef-ac0a-ad740414ebde/Screenshot_20211013-164449.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211026%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211026T061501Z&X-Amz-Expires=86400&X-Amz-Signature=8614cbdd714d09c7370ae02a1f1824de1738588b8dccab999ba8a67e78191e5f&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-164449.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: GridView.count( // GridView.count()는 간단하게 그리드를 작성하는데 도움을 준다
        crossAxisCount: 2, // crossAxisCount로 열 수를 지정할 수 있다
        children: <Widget>[
          Container(
            color: Colors.red,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.green,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.blue,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
        ],

      ),
    );
  }
}
```

# PageView

![PageView](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/b1339bb0-9855-48a7-96e7-104035a660f9/Screenshot_20211013-164619.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211026%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211026T061625Z&X-Amz-Expires=86400&X-Amz-Signature=68470f61b15250274549a4571568da5b5c19aad5a6cabaeaf83c51eccf578291&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-164619.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('제목'),
      ),
      body: PageView( // PageView는 페이지를 좌우로 슬라이드하여 넘길 수 있도록 해주는 위젯이다
        children: <Widget>[ // 하지만 Tab과 연동하여 사용하지 않으면 슬라이드 가능여부를 사용자가 모를수 있기 때문에 단독으로 사용되는 경우는 적다
          Container(
            color: Colors.red,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.green,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
          Container(
            color: Colors.blue,
            width: 100,
            height: 100,
            padding: const EdgeInsets.all(8.0),
            margin: const EdgeInsets.all(8.0),
          ),
        ],

      ),
    );
  }
}
```

# TabBar

![TabBar](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/16f3fba6-ad30-4400-8bfa-6395295bdf0e/Screenshot_20211013-165759.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211026%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211026T061902Z&X-Amz-Expires=86400&X-Amz-Signature=1bb2a7d4824cc7f385a8aa984fb72de2f6ba71326a5244a17071fd0761e9d99b&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211013-165759.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}
// TabBar 만들기
// AppBar, TabBar, Tab, TabBarView 조합해서 만들기
class MyHomePage extends StatelessWidget {

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 3,
      child:  Scaffold(
      appBar: AppBar(
        title: Text('제목!'),
        bottom: TabBar(
          tabs: <Widget>[
            Tab(icon: Icon(Icons.tag_faces),),
            Tab(text: '메뉴2',),
            Tab(icon: Icon(Icons.info), text: '메뉴3',)
          ],
        ),
      ),
      body: TabBarView(
        children: <Widget>[
          Container(
            color: Colors.red,
            width: 100,
            height: 100,
          ),
          Container(
            color: Colors.green,
            width: 100,
            height: 100,
          ),
          Container(
            color: Colors.blue,
            width: 100,
            height: 100,
          ),
        ],

      ),
    ),
    );

  }
}
```

# BottomNavigationBar

![BottomNavigationBar](https://s3.us-west-2.amazonaws.com/secure.notion-static.com/cdcb0502-5422-45c5-8ced-e198d5cf628f/Screenshot_20211014-113756.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAT73L2G45O3KS52Y5%2F20211027%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211027T024847Z&X-Amz-Expires=86400&X-Amz-Signature=0745406172304020638912f272699338d40b77cfc5bde875462162b7adf12db4&X-Amz-SignedHeaders=host&response-content-disposition=filename%20%3D%22Screenshot_20211014-113756.jpg%22)

```dart
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Flutter Demo',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: MyHomePage(),
    );
  }
}

class MyHomePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('BottomNavigationBar'),
      ),
      bottomNavigationBar: BottomNavigationBar(items: [
        BottomNavigationBarItem(
          icon: Icon(Icons.home),
          title: Text('Home'),
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.person),
          title: Text('Profile'),
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.notifications),
          title: Text('Notification'),
        ),
      ],
      ),
    );
  }
}
```

## Ref

[참고링크](https://nomad-programmer.tistory.com/244)
