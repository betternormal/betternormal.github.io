---
title: '기능브랜치에서 작업중 main branch가 업데이트 되었다. rebase를 활용하는 방법은?'
date: '2025-05-25'
tags: ['git']
draft: false
summary: 'main 브랜치에는 새로운 커밋이 생김 - feature-branch는 예전 시점의 main을 기준으로 작업 중 - 최신 main을 기반으로 기능 브랜치를 정리하고 싶음 필요하다면 git log --oneline --graph 명령어로 히스토리 시각화를 추천드립니다. …'
---

## **1. 상황 설명**

- main 브랜치에는 새로운 커밋이 생김
- feature-branch는 예전 시점의 main을 기준으로 작업 중
- 최신 main을 기반으로 기능 브랜치를 정리하고 싶음

---

## **✅ Rebase 절차**

### **1. main 브랜치 최신화**

```
git checkout main
git pull origin main
```

> 원격 저장소의 최신 main을 로컬에 반영합니다.

---

### **2. 기능 브랜치로 이동**

```
git checkout feature-branch
```

---

### **3. Rebase 실행**

```
git rebase main
```

> feature-branch의 커밋들을 최신 main 위로 “재적용”합니다.

---

### **4. 충돌 발생 시**

```
# 충돌 파일 수정 후
git add <수정한 파일>
git rebase --continue
```

> 충돌이 여러 번 날 수 있으므로, 그때마다 해결하고 --continue 실행.

---

### **5. rebase 완료 후 원격 푸시 (강제 푸시 필요할 수 있음)**

```
git push --force-with-lease
```

> rebase는 커밋 히스토리를 다시 쓰는 작업이므로 강제 푸시가 필요합니다.

---

## **🔁 요약**

```
git checkout main
git pull origin main

git checkout feature-branch
git rebase main
# 충돌 해결: git add + git rebase --continue

git push --force-with-lease
```

---

필요하다면 git log --oneline --graph 명령어로 히스토리 시각화를 추천드립니다.

혹시 이 과정을 실제 브랜치로 함께 시뮬레이션해볼까요?

## 2. feature-branch: main에서 분기되었지만, **아직 커밋이 하나도 없는상황**

즉, feature-branch는 단순히 main에서 갈라지기만 했고 **아직 작업을 시작하지 않은 상태**입니다.

---

## **✅ 가장 깔끔한 해결 방법**

이 경우는 **브랜치를 새로 만드는 것과 거의 다름**이기 때문에,

feature-branch를 main 기준으로 **다시 리베이스하거나 리셋**하면 됩니다.

### **1. 가장 간단한 방법 – 리베이스**

```
git checkout feature-branch
git rebase main
```

- 커밋이 없으므로 충돌도 없고, 그냥 main 위로 위치가 이동됨
- 즉시 완료됨
