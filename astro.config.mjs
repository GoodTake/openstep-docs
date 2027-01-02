import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';
import { movedPages } from './src/moved-pages.mjs';
import { legalSection, sections } from './src/sections.mjs';

// Old page URLs keep working in every locale. The locale prefixes mirror `locales` below.
const localePrefixes = ['', 'zh-tw/', 'ja/', 'ko/', 'fr/'];
const movedRedirects = Object.fromEntries(
  localePrefixes.flatMap((prefix) =>
    Object.entries(movedPages).map(([from, to]) => [`/${prefix}${from}`, `/${prefix}${to}/`]),
  ),
);

const sidebarGroup = ({ label, translations, items }, collapsed = true) => ({
  label,
  translations,
  collapsed,
  items: items.map((item) => {
    if (typeof item === 'string') return item;
    return item.dir ? { autogenerate: { directory: item.dir } } : sidebarGroup(item);
  }),
});

export default defineConfig({
  site: 'https://docs.openstep.academy',
  redirects: {
    '/zh-cn': '/zh-tw',
    '/en': '/',
    ...movedRedirects,
  },
  integrations: [
    starlight({
      title: 'OpenStep',
      logo: {
        dark: './src/assets/brand/openstep-lockup-on-dark.svg',
        light: './src/assets/brand/openstep-lockup-on-light.svg',
        alt: '',
        replacesTitle: true,
      },
      // `text` blocks hold messages to copy: long sentences wrap instead of running off the page.
      expressiveCode: { defaultProps: { overridesByLang: { text: { wrap: true } } } },
      plugins: [
        starlightThemeBlack({
          sidebar: { useDropdowns: true },
          navLinks: sections.map(({ label, translations, entrySlug }) => ({
            slug: entrySlug,
            translations: { en: label, ...translations, 'zh-tw': translations['zh-TW'] },
          })),
        }),
      ],
      customCss: ['./src/styles/brand.css'],
      components: { PageTitle: './src/components/PageTitle.astro' },
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' } },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap',
          },
        },
        {
          tag: 'script',
          // Dark for everyone. A light kept from before this default is dropped once; what is picked after that stays.
          content:
            "try { const key = 'starlight-theme'; const t = localStorage.getItem(key); if (!localStorage.getItem('openstep-docs-dark') || (t !== 'light' && t !== 'dark')) { localStorage.setItem(key, 'dark'); localStorage.setItem('openstep-docs-dark', '1'); } } catch {}",
        },
      ],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
        ja: { label: '日本語', lang: 'ja' },
        ko: { label: '한국어', lang: 'ko' },
        fr: { label: 'Français', lang: 'fr' },
      },
      // The parts stand open and their groups are folded: every group can be seen, and the list stays short.
      sidebar: [...sections.map((section) => sidebarGroup(section, false)), sidebarGroup(legalSection)],
    }),
  ],
});
