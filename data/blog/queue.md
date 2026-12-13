---
title: 'Queue'
date: '2020-12-27'
tags: ['DataStructure']
draft: false
summary: "큐는 자료구조의 하나로 '대기행렬'이로고 불린다. 아래 사진과 같이 줄서있는 행렬을 생각하면 이해하기 쉽다. 큐에 데이터를 추가하면 가장 뒤에 추가되며 이를 enqueue라고 한다. 데이터를 꺼낼때는 가장 오래 대기중인 데이터를 꺼내며 dequeue라고 한다. 먼저 넣…"
---

# summary

큐는 자료구조의 하나로 '대기행렬'이로고 불린다.  
아래 사진과 같이 줄서있는 행렬을 생각하면 이해하기 쉽다.
큐에 데이터를 추가하면 가장 뒤에 추가되며 이를 `enqueue`라고 한다.  
데이터를 꺼낼때는 가장 오래 대기중인 데이터를 꺼내며 `dequeue`라고 한다.  
먼저 넣은것을 먼저 꺼내는 구조를 'First In First out'이라고 하며, 앞을자만 따서 'FIFO'이라고 한다.  
주로 어떤 작업을 순서대로 실행하기 위해 대기 시킬 때 사용한다.

| Access | Search | Insert | Delete |
| :----: | :----: | :----: | :----: |
|  O(n)  |  O(n)  |  O(1)  |  O(1)  |

### **Queue**

![Untitled (4)](https://user-images.githubusercontent.com/64571546/103162593-e0634200-4835-11eb-87e6-5237e8b3d948.png)
큐는 FIFO(First In First Out) 구조로 데이터를 저장하는 방식이다. 가장 먼저 저장된 자료가 가장먼저 나간다.

예를들면 매장 앞에 서는 줄과 같이 작동한다. 사람들이 맨 끝에 줄을 서고, 맨 앞에서부터 매장에 들어가는 것과 같다.
![_2020-12-23__7 21 36](https://user-images.githubusercontent.com/64571546/103162595-e2c59c00-4835-11eb-8dd4-a536bde3eac9.png)
![Untitled (5)](https://user-images.githubusercontent.com/64571546/103162596-e48f5f80-4835-11eb-9b87-12790481e7de.png)

### Methods

- `enqueue(element)` - 요소를 큐의 뒤에 추가합니다.
- `dequeue()` - 요소를 큐의 앞에서 제거하고 반환합니다.
- `size()` - 큐의 현재 요소 개수를 반환합니다.
  > queue는 array와 linked list로 구현할 수 있지만, array로 구현하는 경우 0번째 요소가 dequeue되는 경우 전체배열의 인덱스를 조정하면서 O(n)의 비용이 발생한다. 그렇기 때문에 queue는 `linked list`로 구현하는게 바람직하다

```js
class Queue {
  constructor() {
    this.storage = {}
    this.front = 0
    this.rear = 0
  }

  size() {
    return this.rear - this.front
  }

  enqueue(element) {
    this.storage[this.rear] = element
    this.rear += 1
  }

  dequeue() {
    if (this.size() === 0) {
      return
    }

    const result = this.storage[this.front]
    delete this.storage[this.front]
    this.front += 1

    return result
  }
}

module.exports = Queue
```

> ## 스택과 큐의 차이점

- 스택은 최상단 에서만 자료의 추가 및 삭제가 이루어 지지만 큐는 앞쪽에서 자료가 꺼내지고, 뒤에서 새로운 자료가 추가된다.

- 스택 에서는 가장 마지막으로 추가된 자료만 알려주면 되지만 큐는 맨앞에 있는 자료를 알려주면 된다.

- 큐에는 들어오는 곳과 나가는 곳의 위치가 다를수도 있다. 그래서 스택과 달리 이를 가리키는 포인터가 두개 필요할 수 있다.
