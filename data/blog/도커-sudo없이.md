---
title: 'sudo없이 Docker사용하기'
date: '2025-10-07'
tags: ['docker']
draft: false
summary: 'Ubuntu에서 sudo 없이 Docker 명령을 실행하려면 현재 사용자를 Docker 그룹에 추가하면 된다 Docker 설치 시 자동으로 docker 그룹이 만들어지지만, 혹시 모르니 확인해봅니다. 만약 아무 결과도 없다면 그룹을 직접 생성한다 • $USER 는 현재…'
---

Ubuntu에서 sudo 없이 Docker 명령을 실행하려면 현재 사용자를 Docker 그룹에 추가하면 된다

# 1. Docker 그룹이 존재하는지 확인

Docker 설치 시 자동으로 docker 그룹이 만들어지지만, 혹시 모르니 확인해봅니다.

```bash
grep docker /etc/group
```

만약 아무 결과도 없다면 그룹을 직접 생성한다

```bash
sudo groupadd docker
```

# 2. 현재 사용자를 docker 그룹에 추가

```bash
sudo usermod -aG docker $USER
```

    •	$USER 는 현재 로그인한 사용자 이름을 의미
    •	다른 사용자를 추가하고 싶다면 $USER 대신 사용자명을 적으세요 (예: ubuntu)

# 3. 그룹 변경 사항 적용

이제 그룹에 들어갔지만, 현재 세션에는 반영되지 않습니다.

아래 중 하나를 선택하세요:
• 로그아웃 후 다시 로그인
(가장 안전하고 확실한 방법)

또는
• 현재 세션에 바로 반영

```bash
newgrp docker
```

# 4. sudo 없이 Docker 실행 테스트

```bash
docker ps
```

⚠️ 보안 주의사항

docker 그룹에 속하면 root 권한과 거의 동일한 권한을 얻게 된다
즉, 악의적인 사용자가 docker 그룹에 있다면 시스템 전체를 제어할 수 있다

따라서 개인 개발 환경에서는 OK,
공용 서버나 다중 사용자 환경에서는 주의가 필요하다

# ✅ 정리 요약

1 sudo groupadd docker (필요 시) docker 그룹 생성  
2 sudo usermod -aG docker $USER 현재 사용자 그룹에 docker 추가  
3 newgrp docker 또는 재로그인 변경사항 반영  
4 docker ps sudo 없이 테스트
