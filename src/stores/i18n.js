import { computed, ref } from 'vue';
import zh from '../locales/zh.js';
import en from '../locales/en.js';

const STORAGE_KEY = 'ccapibox-site-locale';
const messages = { zh, en };

function detectInitialLocale() {
  if (typeof window === 'undefined') return 'zh';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved && messages[saved]) return saved;
  const nav = (navigator.language || '').toLowerCase();
  return nav.startsWith('zh') ? 'zh' : 'en';
}

const locale = ref(detectInitialLocale());

export function useI18n() {
  const t = computed(() => messages[locale.value] || zh);

  function setLocale(next) {
    if (!messages[next]) return;
    locale.value = next;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }

  function toggleLocale() {
    setLocale(locale.value === 'zh' ? 'en' : 'zh');
  }

  return {
    locale,
    t,
    setLocale,
    toggleLocale
  };
}
