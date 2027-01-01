---
title: 플랫폼 안내
description: OpenStep을 쓸 때 알아 둘 제품의 경계.
sidebar:
  order: 2
---

- 빌드는 플랫폼이 제공하는 격리된 환경에서 이루어집니다. 시작하는 데 직접 호스트를 둘 필요는 없습니다.
- 채팅에 **This chat got too long**이라고 나오면 메시지를 다시 보냅니다. 다음 턴은 새로 시작되며, 지금까지 만든 것은 모두 안전합니다.
- Agent가 아직 빌드 중일 때는 게시할 수 없습니다. 빌드가 멈출 때까지 헤더의 **Publish**가 회색으로 비활성화됩니다. [라이브로 전환하기](/ko/build/go-live/)를 참고하세요.
- Agent의 소유자만 게시하고, 열 수 있는 사람을 바꾸고, 삭제할 수 있습니다. 편집자는 채팅하고 빌드할 수 있으며 뷰어는 볼 수만 있습니다. [다른 사람과 함께 작업하기](/ko/agent/work-with-others/)를 참고하세요.
- **Publish**는 Agent의 모든 앱을 함께 라이브로 올립니다. 앱 하나라도 실패하면 아무것도 바뀌지 않고 라이브 버전은 이전 그대로입니다.
- 커스텀 도메인은 그 시점에 **Console**의 **Deployments**에 있는 **Domains** 아래에 표시된 DNS 대상을 사용합니다. 앱마다 자체 도메인이 있습니다. [도메인](/ko/build/domains/)을 참고하세요.
- 앱의 라이브 운영과 빌드 모두 SSU가 듭니다. [SSU란](/ko/account/what-is-ssu/) 페이지를 참고하세요.
- 이 사이트는 OpenStep Studio, OpenStep Desktop, OpenStep CLI를 설명합니다. 내부 엔지니어링 명세나 배포 노트를 사용자 문서로 취급하지 마세요.
