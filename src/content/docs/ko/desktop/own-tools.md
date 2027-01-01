---
title: 내 AI 도구 사용
description: OpenStep Desktop 안에서 내 계정으로 Codex, Claude Code, Antigravity 또는 Grok Build에 직접 로그인합니다.
sidebar:
  order: 4
---

Codex, Claude Code, Antigravity, Grok Build는 이미 설치되어 있습니다. 내 계정으로 각 도구에 직접 로그인합니다. 도구마다 한 번만 하면 됩니다.

OpenStep Desktop을 처음 열면 ChatGPT, Claude, Google, Grok 중 어떤 계정이 있는지 묻습니다. 하나를 선택하면 단계 옆에 그 도구가 열립니다. 하나만 있으면 시작할 수 있습니다.

건너뛰려면 **나중에**를 클릭합니다. 다시 열려면 설정의 **계정**에서 **AI 계정**을 찾습니다.

## Codex

1. **ChatGPT** 옆의 **Codex 열기**를 클릭합니다.
2. 링크가 나올 때까지 Enter를 누릅니다.
3. 링크를 클릭하고 브라우저에서 로그인합니다.
4. OpenStep Desktop으로 돌아갑니다. Codex가 선택된 상태로 작업 영역이 자동으로 열립니다.

![왼쪽에는 세 단계가, 오른쪽에는 로그인 방법을 묻는 Codex가 있는 OpenStep Desktop.](/images/desktop/own-tools-1.webp)

로그인했는데 브라우저의 페이지가 열리지 않으면 <strong>로그인했는데 페이지가 열리지 않나요?</strong>를 클릭합니다. 그 페이지의 주소 전체(`localhost` 또는 `127.0.0.1`로 시작)를 복사해 붙여 넣고 **보내기**를 클릭합니다.

[OpenAI의 로그인 안내](https://learn.chatgpt.com/docs/auth)를 참고하세요.

## Claude Code

1. **Claude** 옆의 **Claude Code 열기**를 클릭합니다.
2. 링크가 나올 때까지 Enter를 누릅니다.
3. 링크를 클릭하고 브라우저에서 로그인합니다.
4. 웹페이지에 코드가 나오면 복사해서 Claude Code에 붙여 넣습니다.
5. Claude Code가 선택된 상태로 작업 영역이 자동으로 열립니다.

[Anthropic의 로그인 안내](https://code.claude.com/docs/en/authentication)를 참고하세요.

## Antigravity

1. **Google** 옆의 **Antigravity 열기**를 클릭합니다.
2. 링크가 나올 때까지 Enter를 누릅니다.
3. 링크를 클릭하고 브라우저에서 로그인합니다.
4. 웹페이지에 코드가 나오면 복사해서 Antigravity에 붙여 넣습니다.
5. Antigravity가 선택된 상태로 작업 영역이 자동으로 열립니다.

[Google의 로그인 안내](https://antigravity.google/docs/install)를 참고하세요.

## Grok Build

1. **Grok** 옆의 **Grok Build 열기**를 클릭합니다.
2. Grok 계정이면 아래쪽 화살표 키로 **Sign in with Grok**을 선택합니다.
3. 링크가 나올 때까지 Enter를 누릅니다.
4. 링크를 클릭하고 브라우저에서 로그인합니다. 이 로그인은 Cursor를 거치므로 일부 페이지에 Cursor라고 표시될 수 있습니다.
5. OpenStep Desktop으로 돌아갑니다. Grok Build가 선택된 상태로 작업 영역이 자동으로 열립니다.

[xAI의 Grok Build 안내](https://docs.grok.com/build/overview)를 참고하세요.

## 다른 도구로 바꾸기

1. 입력란 아래의 모델 이름을 클릭합니다.
2. 왼쪽에서 도구를 고른 다음 모델을 고릅니다. 도구마다 로그인했는지 표시됩니다.
3. 도구에 **로그인 안 됨**라고 표시되면 **Claude Code 열기**처럼 그 도구를 여는 버튼을 클릭하고 위의 단계대로 로그인합니다. 그 도구가 선택된 상태로 작업 영역으로 돌아옵니다.

## OpenStep이 하는 일과 하지 않는 일

- OpenStep은 네 도구를 제공업체가 배포한 그대로 설치하고, 클릭하면 엽니다.
- OpenStep은 대신 로그인하지 않으며, 이 도구들의 비밀번호를 절대 묻지 않습니다.
- OpenStep은 도구가 로그인 정보를 보관하는 파일을 읽거나 복사하지 않습니다. 백업에서도 이 파일은 제외됩니다. Codex 로그인을 마치려고 붙여 넣은 주소는 Codex에만 전달되며 보관하지 않습니다.
- 채팅에 입력한 메시지가 도구로 전달되기 전에 OpenStep이 그 텍스트를 [이용 규칙](/ko/legal/terms/#하면-안-되는-일)에 따라 확인하며, 텍스트는 보관하지 않습니다. 터미널에 입력한 내용은 확인하지 않습니다.
- 도구 사용 비용은 제공업체에 냅니다. SSU는 쓰이지 않습니다.
- 내 계정에는 제공업체의 자체 약관이 적용되며, 이를 지킬 책임은 본인에게 있습니다.

## 알아 두기

- 업그레이드한 뒤처럼 OpenStep이 작업 환경을 다른 장비로 옮기면 다시 로그인해야 할 수 있습니다. 파일은 함께 옮겨집니다.
- 도구의 화면이 이 단계와 다르면 도구의 안내를 따르세요. 제공업체가 언제든지 바꿀 수 있습니다.
- 새 채팅에 **한 단계 남았습니다**가 표시되면 아직 준비된 도구가 없다는 뜻입니다. **설정 계속하기**를 클릭해 하나에 로그인하세요.

다음: [OpenStep 모델을 사용량만큼 결제하기](/ko/desktop/openstep-models/).
