<script setup>
import { computed } from 'vue';
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();

const detectedOs = computed(() => {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux')) return 'linux';
  return 'windows';
});

const detectedOsLabel = computed(() => {
  const map = { windows: 'Windows', macos: 'macOS', linux: 'Linux' };
  return map[detectedOs.value] || 'Windows';
});

// Centralized download URLs mapped by card.id + format index
const DOWNLOAD_LINKS = {
  windows: [
    null, // NSIS Installer
    null, // Portable
    'https://apps.microsoft.com/detail/9mt7k6k4jxn7' // Microsoft Store
  ],
  macos: [
    null, // Universal DMG / ZIP
    null // Mac App Store
  ],
  linux: [
    null, // AppImage
    null // .deb
  ],
  extension: [
    'https://chromewebstore.google.com/detail/lgbjkgjpcabdbfhofbonnjfkhflglegc', // Chrome Web Store
    'https://microsoftedge.microsoft.com/addons/detail/jkbmoopoafadjokpejkobcbdibgemnph' // Edge Add-ons
  ]
};

function getDownloadUrl(cardId, index) {
  return DOWNLOAD_LINKS[cardId]?.[index] || null;
}
</script>

<template>
  <div class="container">
    <section class="page-hero">
      <span class="section-kicker">{{ t.downloadPage.kicker }}</span>
      <h1>{{ t.downloadPage.title }}</h1>
      <p>{{ t.downloadPage.subtitle }}</p>
      <div class="detected-banner">
        <span>{{ t.downloadPage.detectedPrefix }}<strong>{{ detectedOsLabel }}</strong></span>
      </div>
    </section>

    <section class="download-grid">
      <article
        v-for="card in t.downloadPage.cards"
        :key="card.id"
        class="card download-card"
        :class="{ recommended: card.id === detectedOs }"
      >
        <div class="download-head">
          <div>
            <h2>{{ card.name }}</h2>
            <p class="download-sub">{{ card.desc }}</p>
          </div>
          <span v-if="card.id === detectedOs" class="rec-badge">
            {{ t.downloadPage.recommended }}
          </span>
        </div>

        <ul class="format-list">
          <li v-for="(fmt, idx) in card.formats" :key="fmt" class="format-row">
            <span class="format-label">{{ fmt }}</span>
            <a
              v-if="getDownloadUrl(card.id, idx)"
              :href="getDownloadUrl(card.id, idx)"
              target="_blank"
              rel="noopener noreferrer"
              class="row-icon-btn"
              :title="`${t.nav.download} - ${fmt}`"
              :aria-label="`${t.nav.download} - ${fmt}`"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
            <span v-else class="row-btn-disabled">
              {{ t.downloadPage.comingSoon }}
            </span>
          </li>
        </ul>
      </article>
    </section>
  </div>
</template>

<style scoped>
.detected-banner {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  font-size: 13.5px;
  color: var(--text-secondary);
}

.detected-banner strong {
  color: var(--accent);
}

.download-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding-bottom: 64px;
}

.download-card {
  display: flex;
  flex-direction: column;
}

.download-card.recommended {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent-soft), var(--shadow-card);
}

.download-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.download-card h2 {
  font-size: 20px;
  margin-bottom: 4px;
}

.download-sub {
  font-size: 13.5px;
  color: var(--text-secondary);
}

.rec-badge {
  font-size: 11.5px;
  font-weight: 700;
  color: #fff;
  background: var(--accent);
  padding: 3px 10px;
  border-radius: 999px;
}

.format-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.format-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
}

.format-label {
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--text-primary);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 30px;
  border-radius: 7px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.18);
  flex-shrink: 0;
  transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.row-icon-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.45);
  transform: translateY(-1px);
}

.row-icon-btn:active {
  transform: translateY(0);
}

:global([data-cc-theme='light']) .row-icon-btn {
  color: #18181b;
  background: #ffffff;
  border-color: var(--border-strong);
}

:global([data-cc-theme='light']) .row-icon-btn:hover {
  background: var(--bg-subtle);
  border-color: #18181b;
}

.row-btn-disabled {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  border-radius: 7px;
  font-family: var(--font-sans);
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  background: var(--bg-subtle);
  color: var(--text-muted);
  border: 1px solid var(--border);
  cursor: default;
}

@media (max-width: 780px) {
  .download-grid {
    grid-template-columns: 1fr;
  }
}
</style>
