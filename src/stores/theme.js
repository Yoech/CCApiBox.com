import { ref, watch } from 'vue';

const STORAGE_KEY = 'ccapibox-site-theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'dark';
}

const theme = ref(getInitialTheme());

function applyTheme(val) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-cc-theme', val);
  }
}

applyTheme(theme.value);

watch(theme, (val) => {
  applyTheme(val);
  try {
    window.localStorage.setItem(STORAGE_KEY, val);
  } catch {
    // ignore storage errors
  }
});

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  }

  return {
    theme,
    toggleTheme
  };
}
