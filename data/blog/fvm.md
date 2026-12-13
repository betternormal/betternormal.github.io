---
title: 'FVM'
date: '2021-12-11'
tags: ['Flutter']
draft: false
summary: 'FVM(Flutter Version Management)은 프로젝트의 Flutterv SDK버전을 쉽게 바꿀수 있도록 도와주는 패키지이다 fvm은 dart의 pub 패키지 관리를 이용해 사용하므로, dart와 pub-cache를 커맨드에서 사용할 수 있게 shell 파…'
---

FVM(Flutter Version Management)은 프로젝트의 Flutterv SDK버전을 쉽게 바꿀수 있도록 도와주는 패키지이다

## 설치

```
brew tap leoafarias/fvm
brew install fvm
```

fvm은 dart의 pub 패키지 관리를 이용해 사용하므로, dart와 pub-cache를 커맨드에서 사용할 수 있게 shell 파일을 설정해야 합니다.

```
vim ~/.zshrc

export PATH="$PATH":"$HOME/bin/cache/dart-sdk/bin"
export PATH="$PATH":"$HOME/.pub-cache/bin"

# FVM golbal Flutter PATH
export PATH="$PATH:$HOME/fvm/default/bin"


pub global activate fvm     // 활성화
```

## 사용법

```
fvm releases                // 출시된 SDK목록 조회
fvm install VERSION_NUM     // 해당버전 설치
fvm list                    // 설치된 버전 목록 조회
fvm use VERSEION_NUM        // 해당버전 프로젝트내 사용


flutter channel stable      // 채널 선택(beta, stable)
flutter upgrade             // 채널 변경후 필요

# 설치후 기존 flutter 명령어 앞에 fvm을 붙여 사용한다
fvm flutter --version

# flutter 명령어를 통해 사용하고 싶다면 global하게 설치한다
fvm global VERSEION_NUM
```

## 가능하면 버전은 최신(3개월)으로 유지하는게 좋다

각프로젝트 경로 + `.fvm/flutter_sdk` 에 sdk들이 설치되게 된다

## IDE에서 직접 바꾸는 경우

Preferences > Languages & Frameworks > Flutter  
![flutterSdk](/static/assets/imgs/flutterSdk.png)

## Ref

- [참고](https://velog.io/@kimbiyam/Flutter-fvmFlutter-Version-Management-사용하기)
