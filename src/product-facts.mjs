// Facts that change, or that only OpenStep's owner can supply. Each one is written here and nowhere else:
// the pages show them through PlanTable.astro, Fact.astro and LegalNotice.astro, in every language.

const COMPUTER = {
  standard: {
    en: 'Standard cloud computer',
    'zh-TW': '標準雲端電腦',
    ja: '標準のクラウドコンピューター',
    ko: '표준 클라우드 컴퓨터',
    fr: 'Ordinateur cloud standard',
  },
  large: {
    en: 'Large cloud computer',
    'zh-TW': '大型雲端電腦',
    ja: '大きなクラウドコンピューター',
    ko: '대형 클라우드 컴퓨터',
    fr: 'Grand ordinateur cloud',
  },
  largest: {
    en: 'Our largest cloud computer',
    'zh-TW': '我們最大的雲端電腦',
    ja: '最大のクラウドコンピューター',
    ko: '가장 큰 클라우드 컴퓨터',
    fr: 'Notre plus grand ordinateur cloud',
  },
};

// Prices and "Ultra" are decided. The other names and the monthly SSU are proposals.
// Keep them the same as the platform's plan list (`/admin/vip`), which is what customers buy.
export const plans = [
  { name: 'Pay as you go', usd: 0, ssu: 0, computer: null },
  { name: 'Starter', usd: 30, ssu: 1500, computer: COMPUTER.standard },
  { name: 'Pro', usd: 125, ssu: 6000, computer: COMPUTER.large },
  { name: 'Ultra', usd: 299, ssu: 10000, computer: COMPUTER.largest },
];

// `value: null` shows the label as a marked gap on the page. Fill in `value` to close the gap in every language;
// use an object such as { en: '…', 'zh-TW': '…' } for a value that has to be translated.
export const facts = {
  downloadUrl: {
    value: null,
    label: {
      en: 'download address',
      'zh-TW': '下載網址',
      ja: 'ダウンロード先の URL',
      ko: '다운로드 주소',
      fr: 'adresse de téléchargement',
    },
  },
  legalEntity: {
    value: null,
    label: {
      en: 'legal name of the Canadian company',
      'zh-TW': '加拿大公司的法定名稱',
      ja: 'カナダ法人の正式名称',
      ko: '캐나다 법인의 정식 명칭',
      fr: 'raison sociale de la société canadienne',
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
