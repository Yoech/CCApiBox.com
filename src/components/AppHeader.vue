<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useTheme } from '../stores/theme.js';
import { useI18n } from '../stores/i18n.js';

const route = useRoute();
const { theme, toggleTheme } = useTheme();
const { locale, locales, t, setLocale } = useI18n();
const mobileOpen = ref(false);

const navItems = [
  { to: '/', key: 'home' },
  { to: '/features', key: 'features' },
  { to: '/platforms', key: 'platforms' },
  { to: '/download', key: 'download' }
];

function isActive(path) {
  return route.path === path;
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" @click="mobileOpen = false">
        <img src="/logo.png" alt="CCApiBox Logo" class="brand-logo" />
        <span class="brand-name">{{ t.brand.name }}</span>
        <span class="brand-version">{{ t.brand.version }}</span>
      </RouterLink>

      <nav class="desktop-nav" aria-label="Primary">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ active: isActive(item.to) }"
        >
          {{ t.nav[item.key] }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <select
          class="lang-select"
          :value="locale"
          aria-label="Language"
          @change="setLocale($event.target.value)"
        >
          <option v-for="item in locales" :key="item.code" :value="item.code">
            {{ item.label }}
          </option>
        </select>

        <button
          class="icon-btn"
          type="button"
          :title="theme === 'dark' ? 'Light mode' : 'Dark mode'"
          aria-label="Toggle theme"
          @click="toggleTheme"
        >
          <svg v-if="theme === 'dark'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        </button>

        <RouterLink to="/download" class="btn btn-primary btn-sm header-cta">
          {{ t.nav.download }}
        </RouterLink>

        <button
          class="icon-btn mobile-menu-btn"
          type="button"
          aria-label="Toggle navigation"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="mobile-drawer">
      <div class="container mobile-drawer-inner">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="mobile-nav-link"
          :class="{ active: isActive(item.to) }"
          @click="mobileOpen = false"
        >
          {{ t.nav[item.key] }}
        </RouterLink>
        <RouterLink
          to="/privacy"
          class="mobile-nav-link"
          :class="{ active: isActive('/privacy') }"
          @click="mobileOpen = false"
        >
          {{ t.nav.privacy }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--header-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
}

.brand-logo {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  object-fit: contain;
}

.brand-name {
  font-size: 17px;
  letter-spacing: -0.02em;
}

.brand-version {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 2px 7px;
  border-radius: 999px;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  padding: 7px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.15s ease, background-color 0.15s ease;
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-elevated);
}

.nav-link.active {
  color: var(--text-primary);
  background: var(--bg-subtle);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn,
.lang-select {
  height: 36px;
  min-width: 36px;
  padding: 0 9px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  border: 1px solid var(--border);
  background: var(--bg-surface);
  font-size: 12.5px;
  font-weight: 600;
  transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}

.lang-select {
  cursor: pointer;
  padding: 0 10px;
}

.icon-btn:hover,
.lang-select:hover,
.lang-select:focus {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--bg-elevated);
  outline: none;
}

.mobile-menu-btn {
  display: none;
}

.mobile-drawer {
  border-top: 1px solid var(--border);
  background: var(--bg-surface);
}

.mobile-drawer-inner {
  display: flex;
  flex-direction: column;
  padding-top: 12px;
  padding-bottom: 16px;
  gap: 4px;
}

.mobile-nav-link {
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-secondary);
}

.mobile-nav-link.active {
  color: var(--accent);
  background: var(--accent-soft);
}

@media (max-width: 860px) {
  .desktop-nav,
  .header-cta {
    display: none;
  }

  .mobile-menu-btn {
    display: inline-flex;
  }
}
</style>
