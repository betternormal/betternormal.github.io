---
title: '로컬브랜치를 원격과 동기화 시키고 싶을 때'
date: '2022-07-05'
tags: ['git']
draft: false
summary: '로컬 브랜치가 원격과 동기화가 되지 않을 때, 원격의 내용으로 강제로 덮어쓰기 - git practice website'
---

로컬 브랜치가 원격과 동기화가 되지 않을 때, 원격의 내용으로 강제로 덮어쓰기

## Master branch

```
$ git fetch --all
$ git reset --hard origin/master
```

## Other branches

```
$ git fetch --all
$ git reset --hard origin/<BRANCH-NAME>
```

## Ref

- [git practice website](https://learngitbranching.js.org/?locale=ko)
