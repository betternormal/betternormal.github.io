---
title: 'linux 기본명령어'
date: '2022-03-14'
tags: ['linux']
draft: false
summary: '선택된 파일, 폴더의 절대경로 복사 - 터미널창 비우기 - 터미널창 비우기 - 현재 디렉토리 경로 - cd .. 부모폴더로 이동 - cd /Users/Documents/linux-practice 절대경로로 이동 - 디렉토리 목록 확인 - -R (recursive) 폴더…'
---

## command + alt + c

    - 선택된 파일, 폴더의 절대경로 복사

## ctrl + l

    - 터미널창 비우기

## clear

    - 터미널창 비우기

## `pwd`(print working directory)

    - 현재 디렉토리 경로

## `cd`(change directory) 폴더이동

    - `cd ..` 부모폴더로 이동
    - `cd /Users/Documents/linux-practice` 절대경로로 이동

## ls(list)

    - 디렉토리 목록 확인
    - -R (recursive) 폴더가 있을경우 폴더내부까지 조회

## mkdir

    - 폴더생성
    - `mkdir -p a/b/c` 하위폴더들을 한번에 생성가능

## rm

    - 파일이나 디렉토리 삭제
    - `rm -r foldername`

## touch

    - 파일생성
    - 이미 존재하는 파일인경우 수정시간 변경
    - 파일이 없는경우 파일생성

## vi

    - vim모드로 진입
    - i 수정모드
    - wq 저장후 종료

## cat

    - 파일 읽기
    - file1 > file2 : 파일 복사
    - file1 >> file2 : file2에 file1내용 넣기
    - file1 file2 > file3: file1과 file2내용을 합쳐 새로운 file3파일 생성
