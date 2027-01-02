// Four parts: get started, the guide, examples, things to look up. The browser and Desktop are one product and work on the
// same Agent, so no part and no group belongs to one of them. Shared by the sidebar, top navbar (astro.config.mjs) and
// home page (HomeSections.astro). An item is a page, a folder of pages, or a group of items with a heading.
const group = (label, zh, ja, ko, fr, items) => ({ label, translations: { 'zh-TW': zh, ja, ko, fr }, items });

export const sections = [
  {
    ...group('Get started', '開始使用', 'はじめる', '시작하기', 'Commencer', [
      'start/what-is',
      'desktop/start',
      'start/create-agent',
      'start/sign-in',
      'start/find-your-way',
    ]),
    entrySlug: 'start/what-is',
    description: {
      en: 'What OpenStep is, Desktop on your own computer, and your first Agent.',
      'zh-TW': '認識 OpenStep、在自己的電腦上裝好 Desktop、建立第一個 Agent。',
      ja: 'OpenStep の概要、自分のコンピューターへの Desktop の導入、最初の Agent。',
      ko: 'OpenStep 소개, 내 컴퓨터에 Desktop 설치, 첫 Agent 만들기.',
      fr: 'Découvrir OpenStep, installer Desktop sur votre ordinateur, créer un premier Agent.',
    },
  },
  {
    ...group('Guide', '使用指南', 'ガイド', '가이드', 'Guide', [
      'desktop/agents',
      group('Build a website', '做網站', 'サイトを作る', '웹사이트 만들기', 'Créer un site', [
        'build/start-website',
        'build/work-page',
        'build/modes',
        'build/describe',
        'build/choose-model',
        'build/progress',
        'build/preview',
      ]),
      group('Use a ready-made agent', '用現成的 Agent', '既製の Agent を使う', '준비된 Agent 사용', 'Utiliser un Agent prêt', [
        'agent/pick-agent',
        'agent/answer-questions',
        'agent/approve-plan',
        'agent/watch-build',
        'agent/use-your-app',
      ]),
      group('Set up Desktop', '安裝與設定 Desktop', 'Desktop の導入と設定', 'Desktop 설치와 설정', 'Installer et régler Desktop', [
        'desktop/install',
        'desktop/connect',
        'desktop/own-tools',
        'desktop/openstep-models',
        'desktop/cloud-computer',
      ]),
      group('Files, programs and tools', '檔案、軟體與工具', 'ファイル、アプリ、ツール', '파일, 프로그램, 도구', 'Fichiers, logiciels et outils', [
        'desktop/your-computer',
        'desktop/add-tools',
        'build/connectors',
        'build/what-your-site-can-do',
        'build/data',
      ]),
      group('Publish and share', '發布與分享', '公開と共有', '게시와 공유', 'Publier et partager', [
        'agent/publish-and-share',
        'build/go-live',
        'build/domains',
        'agent/work-with-others',
        'agent/manage-agents',
      ]),
      group('Plan and SSU', '方案與 SSU', 'プランと SSU', '플랜과 SSU', 'Formule et SSU', [
        'account/what-is-ssu',
        'start/get-ssu',
        'account/balance',
        'account/manage-plan',
        'account/redeem',
      ]),
      'desktop/stuck',
    ]),
    entrySlug: 'desktop/agents',
    description: {
      en: 'One Agent, in the browser and in Desktop: build it, give it your files and tools, publish it.',
      'zh-TW': '同一個 Agent，瀏覽器和 Desktop 都能做：建造、用上你的檔案和工具、發布。',
      ja: 'ブラウザと Desktop で同じ Agent を。作り、ファイルとツールを使い、公開するまで。',
      ko: '브라우저와 Desktop에서 같은 Agent로: 만들고, 파일과 도구를 쓰고, 게시하기.',
      fr: 'Un seul Agent, dans le navigateur et dans Desktop : le créer, lui donner vos fichiers et outils, le publier.',
    },
  },
  {
    ...group('Examples', '案例', '活用例', '활용 사례', 'Exemples', [{ dir: 'examples' }]),
    entrySlug: 'examples/overview',
    description: {
      en: 'Finished things made with OpenStep, with every step and every sentence to copy.',
      'zh-TW': '用 OpenStep 做出來的成品，附完整步驟和可以照抄的句子。',
      ja: 'OpenStep で作ったものを、手順とそのまま使える文章つきで紹介。',
      ko: 'OpenStep으로 만든 결과물과 전체 단계, 그대로 쓸 수 있는 문장.',
      fr: 'Des réalisations faites avec OpenStep, avec chaque étape et chaque phrase à copier.',
    },
  },
  {
    ...group('Reference', '參考', 'リファレンス', '참고', 'Référence', [
      { dir: 'reference' },
      { dir: 'how-it-works' },
      group('For developers', '給開發者', '開発者向け', '개발자용', 'Pour les développeurs', [
        'build/code',
        'build/environment-values',
        'build/container-image',
      ]),
      group('OpenStep CLI', 'OpenStep CLI', 'OpenStep CLI', 'OpenStep CLI', 'OpenStep CLI', [{ dir: 'cli' }]),
    ]),
    entrySlug: 'reference/faq',
    // Heads the pages without a group on the home page.
    pagesLabel: group('How it works', '運作原理', 'しくみ', '작동 방식', 'Fonctionnement', []),
    description: {
      en: 'Common questions, limits, how it works, and the OpenStep CLI for developers.',
      'zh-TW': '常見問題、使用限制、運作原理，以及給開發者的 OpenStep CLI。',
      ja: 'よくある質問、制限事項、しくみ、開発者向けの OpenStep CLI。',
      ko: '자주 묻는 질문, 제한 사항, 작동 방식, 개발자용 OpenStep CLI.',
      fr: 'Questions fréquentes, limites, fonctionnement et la CLI OpenStep pour les développeurs.',
    },
  },
];

// In the sidebar only: not a topic to browse from the top navbar or the home page.
export const legalSection = group('Legal', '法律條款', '法的情報', '법적 고지', 'Mentions légales', [{ dir: 'legal' }]);
