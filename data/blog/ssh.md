---
title: 'SSH 키 생성부터 등록까지'
date: '2025-07-11'
tags: ['git']
draft: false
summary: 'SSH 키를 생성한 후 GitHub에 추가해서 비밀번호 없이 안전하게 git push/pull 하려면 아래 단계를 따라 하시면 됩니다. 터미널에서 다음 명령어 입력: - t ed25519: 최신 알고리즘 (없으면 -t rsa) - C: 키 식별용 주석 (GitHub 이…'
---

SSH 키를 생성한 후 GitHub에 추가해서 비밀번호 없이 안전하게 git push/pull 하려면 아래 단계를 따라 하시면 됩니다.

---

## **✅ 1. SSH 키 생성**

터미널에서 다음 명령어 입력:

```
ssh-keygen -t ed25519 -C "your_email@example.com" -f ~/.ssh/id_work
```

- t ed25519: 최신 알고리즘 (없으면 -t rsa)
- C: 키 식별용 주석 (GitHub 이메일)

**질문이 나오면 이렇게 대답하세요:**

- 저장 위치
  - 기존 키(id_rsa)와 겹치지 않는 새 파일 이름
  - 그냥 Enter → 기본 경로 ~/.ssh/id_ed25519
- 비밀번호 설정: 원하면 입력, 아니면 그냥 Enter, 보안을 위해 설정하는 것을
  권장

---

## **✅ 2. SSH 에이전트 시작 및 키 추가**

```
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### **✅** eval "$(ssh-agent -s)"**의미:**

- \*SSH 에이전트(ssh-agent)**를 **백그라운드에서 실행\*\*합니다.
- 실행되면 출력된 환경 설정(shell export 정보)을 eval을 통해 **현재 셸에 적용**합니다.

### **🔧 무슨 역할을 하냐면:**

- SSH 에이전트는 **개인 키를 메모리에 저장**해서, GitHub나 서버에 연결할 때마다 **매번 비밀번호를 입력하지 않도록** 도와줍니다.
- 즉, 키를 “한번만 인증”하고 이후 자동으로 사용 가능하게 만드는 데 필요합니다.

### **✅** ssh-add ~/.ssh/id_ed25519 **의미:**

- 방금 생성한 SSH 개인 키(id_ed25519)를 **ssh-agent에 등록**합니다.
- 등록되면 이후 GitHub, 리눅스 서버 접속 시 자동으로 이 키를 사용합니다.

### **💡 만약 passphrase(비밀번호)를 설정했다면:**

- 이 명령어를 실행할 때 **한 번만 입력**하면, 세션이 끝날 때까지는 재입력 없이 사용됩니다.

---

## **✅ 3. 공개 키 복사**

생성한 키는 ~/.ssh/ 디렉토리에 id_rsa_work(개인키)와 id_rsa_work.pub(공개키) 두 개의 파일로 저장됩니다. 이 중 공개키의 내용을 복사하여 Git 서비스(GitHub, GitLab 등)에 등록해야 합니다.

```
cat ~/.ssh/id_ed25519.pub
```

또는

```
pbcopy < ~/.ssh/id_ed25519.pub  # (Mac)
xclip -sel clip < ~/.ssh/id_ed25519.pub  # (Linux with xclip)
```

---

## **✅ 4. GitHub에 키 등록**

1. GitHub 접속
2. **“New SSH key”** 클릭
3. Title: 본인이 알아보기 쉬운 이름 (예: “MacBook Air”)
4. Key: 위에서 복사한 id_ed25519.pub 내용 붙여넣기
5. Save

---

## **✅ 5. 연결 테스트**

```
ssh -T git@github.com
```

성공 메시지:

```
Hi your-username! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## **✅ 6. Git 원격 URL이 SSH인지 확인**

```
git remote -v
```

출력이 아래처럼 git@github.com: 형식이면 OK:

```
origin  git@github.com:username/repo.git (fetch)
origin  git@github.com:username/repo.git (push)
```

❗ 만약 https://github.com/... 형식이면 SSH로 바꾸세요:

```
git remote set-url origin git@github.com:username/repo.git
```

# 하나의 PC에서 여러 git 계정을 사용하는방법

SSH 설정 파일 수정

이 단계가 중요합니다. SSH가 어떤 호스트에 접속할 때 어떤 키를 사용해야 하는지 알려주는 설정 파일(~/.ssh/config)을
수정해야 합니다.

~/.ssh/config 파일을 텍스트 편집기로 열고 아래와 같이 내용을 추가합니다. 파일이 없다면 새로 만드세요.

```
# 개인 계정 (기본값)
Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_rsa

# 업무용 계정 (별칭 사용)
Host github.com-work
  HostName github.com
 User git
 IdentityFile ~/.ssh/id_rsa_work
```

- Host: SSH 접속 시 사용할 호스트의 별칭입니다. github.com-work처럼 기존 주소와 다르게 임의로 지정합니다.
- HostName: 실제 접속할 서버 주소입니다.
- IdentityFile: 이 호스트 별칭으로 접속할 때 사용할 SSH 키(개인키)의 경로입니다.

  ### 설정 사용하기

  이제 Git 리포지토리를 클론하거나 원격 주소를 설정할 때 위에서 만든 Host 별칭을 사용하면 됩니다.

  새 리포지토리를 클론할 경우:

  git@github.com: 대신 git@github.com-work: 처럼 별칭을 사용합니다.

```
# 원래 방식: git clone git@github.com:username/repo.git
# 변경 방식:
git clone git@github.com-work:work-username/work-repo.git
```

기존 리포지토리의 원격 주소를 변경할 경우:

해당 리포지토리 폴더로 이동한 뒤, git remote set-url 명령어를 사용합니다.

```
git remote set-url origin git@github.com-work:work-username/work-repo.git
```

### 리포지토리별 Git 사용자 정보 설정

SSH 키는 Git 서버에 인증하는 역할을 하고, 커밋에 기록될 작성자 정보(user.name, user.email)는 별개입니다. 따라서 각
리포지토리마다 올바른 작성자 정보가 기록되도록 로컬 설정을 해주는 것이 좋습니다.

업무용 리포지토리 폴더 안에서 아래 명령어를 실행하세요.

```
git config user.name "Your Work Name"
git config user.email "your-work-email@example.com"
```

이제 이 리포지토리에서 커밋하는 모든 내용은 방금 설정한 업무용 이름과 이메일로 기록됩니다.
