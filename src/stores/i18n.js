import { computed, ref } from 'vue';
import zh from '../locales/zh.js';
import en from '../locales/en.js';
import es from '../locales/es.js';
import fr from '../locales/fr.js';
import de from '../locales/de.js';
import ar from '../locales/ar.js';
import ru from '../locales/ru.js';
import ja from '../locales/ja.js';
import ko from '../locales/ko.js';

const STORAGE_KEY = 'ccapibox-site-locale';
const SITE_ORIGIN = 'https://www.ccapibox.com';

export const SUPPORTED_LOCALES = [
  { code: 'zh', label: '中文', htmlLang: 'zh-CN', dir: 'ltr' },
  { code: 'en', label: 'English', htmlLang: 'en', dir: 'ltr' },
  { code: 'es', label: 'Español', htmlLang: 'es', dir: 'ltr' },
  { code: 'fr', label: 'Français', htmlLang: 'fr', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', htmlLang: 'de', dir: 'ltr' },
  { code: 'ar', label: 'العربية', htmlLang: 'ar', dir: 'rtl' },
  { code: 'ru', label: 'Русский', htmlLang: 'ru', dir: 'ltr' },
  { code: 'ja', label: '日本語', htmlLang: 'ja', dir: 'ltr' },
  { code: 'ko', label: '한국어', htmlLang: 'ko', dir: 'ltr' }
];

const messages = { zh, en, es, fr, de, ar, ru, ja, ko };

let currentRouteName = 'home';
let currentRoutePath = '/';

function normalizeLocale(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const lower = raw.trim().toLowerCase();
  if (messages[lower]) return lower;
  const base = lower.split(/[-_]/)[0];
  return messages[base] ? base : null;
}

function detectInitialLocale() {
  if (typeof window === 'undefined') return 'en';

  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLocale(params.get('lang'));
    if (fromQuery) return fromQuery;
  } catch {
    // ignore
  }

  try {
    const fromStorage = normalizeLocale(window.localStorage.getItem(STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // ignore
  }

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? [...navigator.languages, navigator.language]
      : [navigator.language];

  for (const item of candidates) {
    const matched = normalizeLocale(item);
    if (matched) return matched;
  }

  return 'en';
}

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, extraAttrs = {}) {
  if (typeof document === 'undefined') return;
  const selectorParts = [`link[rel="${rel}"]`];
  for (const [k, v] of Object.entries(extraAttrs)) {
    selectorParts.push(`[${k}="${v}"]`);
  }
  let el = document.head.querySelector(selectorParts.join(''));
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    for (const [k, v] of Object.entries(extraAttrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function resolveRouteSeo(pack, routeName) {
  const baseTitle = pack.seo?.title || `${pack.brand.name} — ${pack.brand.tagline}`;
  const baseDesc = pack.seo?.description || pack.hero.subtitle;

  switch (routeName) {
    case 'features':
      return {
        title: `${pack.nav.features} — ${pack.brand.name}`,
        description: pack.featuresPage?.subtitle || baseDesc
      };
    case 'platforms':
      return {
        title: `${pack.nav.platforms} — ${pack.brand.name}`,
        description: pack.platformsPage?.subtitle || baseDesc
      };
    case 'download':
      return {
        title: `${pack.nav.download} — ${pack.brand.name}`,
        description: pack.downloadPage?.subtitle || baseDesc
      };
    case 'privacy':
      return {
        title: `${pack.nav.privacy} — ${pack.brand.name}`,
        description: pack.privacyPage?.intro || baseDesc
      };
    case 'not-found':
      return {
        title: `${pack.notFound.title} — ${pack.brand.name}`,
        description: pack.notFound.desc
      };
    default:
      return {
        title: baseTitle,
        description: baseDesc
      };
  }
}

export function syncHeadSeo(routeName = currentRouteName, routePath = currentRoutePath) {
  currentRouteName = routeName || 'home';
  currentRoutePath = routePath || '/';

  if (typeof document === 'undefined') return;

  const code = locale.value;
  const meta = SUPPORTED_LOCALES.find((l) => l.code === code) || SUPPORTED_LOCALES[1];
  const pack = messages[code] || en;
  const { title, description } = resolveRouteSeo(pack, currentRouteName);

  const normalizedPath = currentRoutePath === '/' ? '' : currentRoutePath;
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath || '/'}`;
  const localizedUrl = `${SITE_ORIGIN}${normalizedPath || '/'}?lang=${code}`;

  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.dir;
  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', pack.seo?.keywords || '');

  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:locale', pack.seo?.ogLocale || 'en_US');
  upsertMeta('property', 'og:url', localizedUrl);

  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);

  upsertLink('canonical', canonicalUrl);

  for (const item of SUPPORTED_LOCALES) {
    upsertLink('alternate', `${SITE_ORIGIN}${normalizedPath || '/'}?lang=${item.code}`, {
      hreflang: item.htmlLang
    });
  }
  upsertLink('alternate', canonicalUrl, { hreflang: 'x-default' });
}

const locale = ref(detectInitialLocale());
syncHeadSeo();

export function useI18n() {
  const t = computed(() => messages[locale.value] || en);

  function setLocale(next) {
    const normalized = normalizeLocale(next);
    if (!normalized) return;
    locale.value = normalized;
    syncHeadSeo();
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // ignore
    }
  }

  return {
    locale,
    locales: SUPPORTED_LOCALES,
    t,
    setLocale
  };
}
