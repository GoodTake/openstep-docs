---
title: 내 AI 도구 사용
description: 클라우드 컴퓨터의 터미널에서 Claude Code, Codex 또는 Antigravity에 직접 로그인합니다.
sidebar:
  order: 4
---

Claude Code, Codex, Antigravity는 클라우드 컴퓨터에 이미 설치되어 있습니다. OpenStep Desktop 안의 터미널에서 내 계정으로 각 도구에 직접 로그인합니다. 도구마다 한 번만 하면 됩니다.

## Codex

1. 대화를 열고 오른쪽 위의 **Toggle terminal drawer**를 클릭합니다. 아래쪽에 터미널이 열립니다.
2. `codex`를 입력하고 Enter를 누릅니다.
3. **Sign in with Device Code**를 선택합니다. 다른 선택지인 **Sign in with ChatGPT**는 같은 컴퓨터에 있는 브라우저에 연결되어야 하는데, 브라우저는 내 Mac에 있습니다.
4. 표시된 링크를 브라우저에서 열고, 로그인한 뒤 코드를 입력합니다.
5. 채팅으로 돌아가 채팅 입력란 아래쪽에서 Codex 모델을 선택합니다.

![OpenStep Desktop 아래쪽의 터미널. Codex가 어떤 방식으로 로그인할지 묻고 있습니다.](/images/desktop/own-tools-1.webp)

ChatGPT가 먼저 보안 설정에서 기기 코드 로그인을 켜라고 요청할 수 있습니다. [OpenAI의 로그인 안내](https://learn.chatgpt.com/docs/auth)를 참고하세요.

## Claude Code

1. 대화 오른쪽 위의 **Run in terminal**을 클릭한 다음 **Run Claude Code in terminal**을 클릭합니다.
2. 텍스트 스타일을 선택한 다음 로그인 단계를 따릅니다.
3. 표시된 로그인 링크를 복사하거나 `c`를 눌러 복사한 다음, 브라우저에서 엽니다.
4. 브라우저에 코드가 표시되면 복사해서 터미널에 붙여 넣습니다.
5. 터미널에서 계속하거나, **Back to chat**을 클릭하고 채팅 입력란 아래쪽에서 Claude 모델을 선택합니다.

[Anthropic의 로그인 안내](https://code.claude.com/docs/en/authentication)를 참고하세요.

## Antigravity

Antigravity는 터미널에서만 동작하며 채팅에서는 동작하지 않습니다.

1. 대화 오른쪽 위의 **Run in terminal**을 클릭한 다음 **Run Antigravity in terminal**을 클릭합니다.
2. 로그인 방법을 선택하고 표시된 링크를 브라우저에서 엽니다.
3. 브라우저에서 코드를 복사해 터미널에 붙여 넣습니다.

[Google의 로그인 안내](https://antigravity.google/docs/install)를 참고하세요.

## OpenStep이 하는 일과 하지 않는 일

- OpenStep은 세 도구를 제공업체가 배포한 그대로 설치하고, 클릭하면 엽니다.
- OpenStep은 대신 로그인하지 않으며, 이 도구들의 비밀번호를 절대 묻지 않습니다.
- OpenStep은 도구가 로그인 정보를 보관하는 파일을 읽거나 복사하지 않습니다. 클라우드 컴퓨터의 백업에서도 이 파일은 제외됩니다.
- 채팅에 입력한 메시지가 도구로 전달되기 전에 OpenStep이 그 텍스트를 [이용 규칙](/ko/legal/terms/#하면-안-되는-일)에 따라 확인하며, 텍스트는 보관하지 않습니다. 터미널에 입력한 내용은 확인하지 않습니다.
- 도구 사용 비용은 제공업체에 냅니다. SSU는 쓰이지 않습니다.
- 내 계정에는 제공업체의 자체 약관이 적용되며, 이를 지킬 책임은 본인에게 있습니다.

## 알아 두기

- 업그레이드한 뒤처럼 클라우드 컴퓨터가 다른 장비로 옮겨지면 다시 로그인해야 할 수 있습니다. 파일은 함께 옮겨집니다.
- 도구의 화면이 이 단계와 다르면 도구의 안내를 따르세요. 제공업체가 언제든지 바꿀 수 있습니다.
- 채팅에 **Enable a provider in Settings to send a message**가 표시되면 아직 준비된 도구가 없다는 뜻입니다. 먼저 하나에 로그인하거나, **Open provider settings**를 클릭해 상태를 확인하세요.

다음: [OpenStep 모델을 사용량만큼 결제하기](/ko/desktop/openstep-models/).
