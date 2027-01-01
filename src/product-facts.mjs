// Facts that change, or that only OpenStep's owner can supply. Each one is written here and nowhere else:
// the pages show them through PlanTable.astro, Fact.astro and LegalNotice.astro, in every language.

// How strong the cloud computer of a plan is, in the words of the pricing page and the Billing page.
const POWER = {
  standard: {
    en: 'Standard power',
    'zh-TW': '標準性能',
    ja: '標準の性能',
    ko: '표준 성능',
    fr: 'Puissance standard',
  },
  more: {
    en: 'More power',
    'zh-TW': '性能更強',
    ja: 'より高い性能',
    ko: '더 높은 성능',
    fr: 'Plus de puissance',
  },
  maximum: {
    en: 'Maximum power',
    'zh-TW': '性能最強',
    ja: '最高の性能',
    ko: '최고 성능',
    fr: 'Puissance maximale',
  },
};

// Prices, monthly SSU and "Ultra" are decided. The other names are proposals.
// Keep them the same as the platform's plan list (`/admin/vip`), which is what customers buy.
export const plans = [
  { name: 'Pay as you go', usd: 0, ssu: 0, power: null },
  { name: 'Starter', usd: 30, ssu: 3000, power: POWER.standard },
  { name: 'Pro', usd: 125, ssu: 15000, power: POWER.more },
  { name: 'Ultra', usd: 299, ssu: 45000, power: POWER.maximum },
];

// `value: null` shows the label as a marked gap on the page. Fill in `value` to close the gap in every language;
// use an object such as { en: '…', 'zh-TW': '…' } for a value that has to be translated.
export const facts = {
  // The Billing page, not one installer: its Download Desktop button always gives the newest package.
  downloadUrl: {
    value: 'https://builder.openstep.academy/plan',
    label: {
      en: 'download address',
      'zh-TW': '下載網址',
      ja: 'ダウンロード先の URL',
      ko: '다운로드 주소',
      fr: 'adresse de téléchargement',
    },
  },
  // Which computers OpenStep Desktop runs on. Every page that says so shows this line.
  systems: {
    value: {
      en: 'a Mac with an Apple chip (M1 or newer) and macOS 13 or newer',
      'zh-TW': '搭載 Apple 晶片（M1 或更新）、macOS 13 或更新版本的 Mac',
      ja: 'Apple チップ（M1 以降）と macOS 13 以降を搭載した Mac',
      ko: 'Apple 칩(M1 이상)과 macOS 13 이상을 갖춘 Mac',
      fr: 'un Mac avec une puce Apple (M1 ou plus récente) et macOS 13 ou plus récent',
    },
    label: { en: 'supported computers', 'zh-TW': '支援的電腦', ja: '対応するコンピューター', ko: '지원되는 컴퓨터', fr: 'ordinateurs compatibles' },
  },
  legalEntity: {
    value: 'Vision Link Limited',
    label: {
      en: 'legal name of the company',
      'zh-TW': '公司的法定名稱',
      ja: '会社の正式名称',
      ko: '회사의 정식 명칭',
      fr: 'raison sociale de la société',
    },
  },
  legalAddress: {
    value: null,
    label: {
      en: 'registered address',
      'zh-TW': '註冊地址',
      ja: '登記上の住所',
      ko: '등록 주소',
      fr: 'adresse du siège',
    },
  },
  contactEmail: {
    value: null,
    label: {
      en: 'contact email',
      'zh-TW': '聯絡用電子郵件',
      ja: '連絡先メールアドレス',
      ko: '문의 이메일',
      fr: 'adresse e-mail de contact',
    },
  },
  privacyOfficer: {
    value: null,
    label: {
      en: 'name or title of the person responsible for privacy',
      'zh-TW': '私隱負責人的姓名或職銜',
      ja: '個人情報保護責任者の氏名または役職',
      ko: '개인정보 보호 책임자의 이름 또는 직함',
      fr: 'nom ou titre du responsable de la protection des renseignements personnels',
    },
  },
  minimumAge: {
    value: null,
    label: { en: 'minimum age', 'zh-TW': '最低年齡', ja: '最低年齢', ko: '최소 연령', fr: 'âge minimum' },
  },
  governingLaw: {
    value: null,
    label: {
      en: 'governing law: province and country',
      'zh-TW': '適用法律：省份與國家',
      ja: '準拠法：州と国',
      ko: '준거법: 주와 국가',
      fr: 'droit applicable : province et pays',
    },
  },
  dataLocation: {
    value: null,
    label: {
      en: 'countries where the data is stored',
      'zh-TW': '資料儲存的國家或地區',
      ja: 'データを保存する国',
      ko: '데이터가 저장되는 국가',
      fr: 'pays où les données sont conservées',
    },
  },
  effectiveDate: {
    value: null,
    label: { en: 'effective date', 'zh-TW': '生效日期', ja: '発効日', ko: '시행일', fr: "date d'entrée en vigueur" },
  },
};

// Set to false once a lawyer has reviewed the legal pages and every gap above is filled in.
export const legalDraft = true;
