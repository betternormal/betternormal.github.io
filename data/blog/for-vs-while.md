---
title: 'for vs. while'
date: '2020-05-29'
tags: ['Javascript']
draft: false
summary: '반복횟수가 정해진 경우 - 주로 배열과 함께 많이 사용 - 무한루프나 특정 조건에 만족할 때까지 반복해야 하는 경우 - 주로 파일을 읽고 쓰기에 많이 사용'
---

> for문과 while문은 반복하는 기능은 같지만,  
> 용도에 차이점이 있다.

## for loop을 사용하는 경우

- 반복횟수가 정해진 경우
- 주로 배열과 함께 많이 사용

```js
let sum = 0
for (let i = 0; i < 10; i++) {
  sum += i
}
console.log(sum)
```

## while문을 사용하는 경우

- 무한루프나 특정 조건에 만족할 때까지 반복해야 하는 경우
- 주로 파일을 읽고 쓰기에 많이 사용

```js
let sum = 0
let i = 1
while (i <= 10) {
  sum += i
  i++
}
console.log(sum)
```
