---
title: '작업내용을 임시로 저장해둘때(stash)'
date: '2024-12-16'
tags: ['git']
draft: false
summary: '작업중인 내용을 임시로 어딘가에 저장해두고 싶을 때 git stash 활용'
---

작업중인 내용을 임시로 어딘가에 저장해두고 싶을 때 git stash 활용

### Git stash

```bash
# 현재 작업중인 내용에 이름을 붙여, 임시저장소로 옮긴다.
git stash push -m "my_stash_name”

git stash list

# 최근 저장내용을 불러오거나 특정 작업내용을 불러온다
git stash pop **OR** git stash pop stash@{1}
```
