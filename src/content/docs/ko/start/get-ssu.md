---
title: SSU 받기
description: 카드나 USDC로 SSU를 구매하거나, 지갑의 SSU를 옮기고 돌려보내거나, 코스 코드를 사용합니다.
sidebar:
  order: 4
---

SSU는 OpenStep이 빌드, 앱이 쓰는 플랫폼 기능, 앱의 라이브 운영에 대해 차감하는 잔액입니다. 얻는 방법은 세 가지입니다. 구매하거나, 지갑에 이미 있는 SSU를 옮기거나, 코스 코드를 사용합니다.

## SSU 구매

1. [Billing 페이지](https://builder.openstep.academy/plan)에서 **Buy SSU**를 클릭합니다. **Home**의 **+ Top up** 버튼도 같은 페이지를 엽니다.
2. **To** 아래에서 SSU를 받을 곳을 선택합니다.
   - **OpenStep balance**: OpenStep 잔액입니다. 빌드, 앱, 플랜 요금을 결제합니다. 대부분의 경우 이것을 선택합니다.
   - **A wallet**: SSU를 Base의 지갑으로 보냅니다. 예를 들어 코스 앱에서 결제할 때 씁니다.
3. **Amount** 아래에 수량을 입력하거나 **100**, **500**, **1,000**, **5,000** 중 하나를 클릭합니다. 한 번에 100~10,000 SSU를 구매할 수 있습니다. 100 SSU는 US$1입니다.
4. **Pay with** 아래에서 카드로 결제하려면 **Stripe**를 선택합니다. SSU를 지갑으로 보내는 경우에는 **USDC**도 선택할 수 있습니다.
5. **You pay**(내는 금액)와 **You get**(받는 수량)을 확인하고, **Pay 10.00 USD**처럼 금액이 적힌 버튼을 클릭합니다.
   - 카드: Stripe의 페이지가 열립니다. 결제하면 Buy SSU 페이지로 돌아오고, SSU가 들어오면 페이지가 알려 줍니다. 결제하지 않고 돌아오면 아무것도 청구되지 않습니다.
   - USDC: 지갑에서 정확한 금액을 승인한 다음 구매를 확인하라고 요청합니다.

플랜 때문에 SSU를 구매했다면, SSU가 들어온 뒤 위쪽의 **Back to Billing**을 클릭합니다. 언제든 돌아가려면 왼쪽 위의 **← Billing**을 클릭합니다.

## 지갑의 SSU 옮기기

지갑에 이미 SSU가 있다면 OpenStep 잔액으로 옮길 수 있습니다.

1. Buy SSU 페이지에서 **To** 아래의 **OpenStep balance**를 그대로 둡니다. **Pay with** 아래에서 **Wallet SSU**를 선택합니다. 지갑에 SSU가 얼마나 있는지 표시됩니다.
2. 수량을 입력하거나 **Max**를 클릭합니다.
3. **Top up**을 클릭하고 지갑에서 전송을 승인합니다.

로그인할 때 쓴 지갑을 사용합니다. 지갑이 다른 네트워크에 있으면 먼저 **Switch to Base**를 클릭합니다.

이미 SSU를 직접 보냈다면 **Top up SSU** 옆의 **⋯** 메뉴를 열고 <strong>Already sent SSU?</strong>를 선택합니다. 트랜잭션 해시를 붙여 넣고 **Check transfer**를 클릭합니다.

## SSU를 지갑으로 돌려보내기

구매하고 아직 쓰지 않은 SSU는 내 계정의 지갑으로 돌려보낼 수 있습니다. 플랜에 포함되었거나 선물로 받은 SSU는 지갑으로 보낼 수 없습니다.

1. Buy SSU 페이지에서 잔액 옆의 **Details**를 열고 **Send back to wallet**을 클릭합니다.
2. 수량을 입력하거나 **Max**를 클릭합니다. 보낼 수 있는 최대 수량이 표시됩니다.
3. 수량이 적힌 버튼을 클릭합니다. 돈이 아니라 SSU를 옮깁니다.

## 코스 코드 사용

코스에서 코드를 받았다면, 코드를 사용해 코스에 참여하고 자리에 딸린 SSU를 받습니다. 계정 메뉴에서 **+ Redeem a code**를 선택하거나, 로그인 페이지에서 **Have a course code? Redeem it →** 링크를 사용합니다. [코드 사용](/ko/account/redeem/)을 참고하세요.

## 알아 두기

- USDC로 구매하려면 지갑에 Base의 USDC와 가스용 Base ETH가 조금 필요합니다.
- 카드 정보는 OpenStep이 아니라 Stripe의 페이지에서 입력합니다. OpenStep은 전체 카드 번호를 절대 받지 않습니다.
- SSU를 지갑으로 보낼 때는 로그인하지 않아도 됩니다. [Buy SSU 페이지](https://builder.openstep.academy/credits)를 열고 주소를 입력합니다. 지갑으로 보낸 SSU는 되돌릴 수 없으니 주소를 확인하세요.
- 빌드나 앱 호출이 진행되는 동안 SSU 일부를 그 작업에 쓰려고 묶어 둡니다. 각 차감 내역은 [Billing 페이지](/ko/account/balance/)의 **Activity**에 표시됩니다.
- 구매한 SSU는 만료되지 않습니다. 월간 플랜에도 매월 SSU가 포함되지만, 그중 남은 것은 결제한 달이 끝날 때 사라집니다. [SSU란](/ko/account/what-is-ssu/) 페이지를 참고하세요.

다음: [Billing 페이지](/ko/account/balance/).
