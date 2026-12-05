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

const buildSnippet = `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Build desktop installers
npm run package:win
npm run package:mac
npm run package:linux

# Build Chrome / Edge MV3 extension
npm run build:extension`;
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
          <li v-for="fmt in card.formats" :key="fmt">{{ fmt }}</li>
        </ul>

        <div class="download-action">
          <RouterLink
            v-if="card.id === 'extension'"
            to="/docs#extension"
            class="btn btn-secondary"
            style="width: 100%"
          >
            {{ card.cta }}
          </RouterLink>
          <a
            v-else
            href="https://github.com/Yoech/ccapibox/releases"
            target="_blank"
            rel="noopener noreferrer"
            class="btn"
            :class="card.id === detectedOs ? 'btn-primary' : 'btn-secondary'"
            style="width: 100%"
          >
            {{ card.cta }}
          </a>
        </div>
      </article>
    </section>

    <section class="source-section card">
      <div class="source-head">
        <div>
          <h2>{{ t.downloadPage.buildFromSourceTitle }}</h2>
          <p>{{ t.downloadPage.buildFromSourceDesc }}</p>
        </div>
        <a
          href="https://github.com/Yoech/ccapibox"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-secondary btn-sm"
        >
          {{ t.downloadPage.viewRepo }}
        </a>
      </div>
      <pre class="code-block">{{ buildSnippet }}</pre>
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
  margin-bottom: 32px;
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
  margin-bottom: 16px;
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
  gap: 8px;
  margin-bottom: 22px;
  flex: 1;
}

.format-list li {
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--text-secondary);
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--bg-elevated);
}

.source-section {
  margin-bottom: 56px;
}

.source-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.source-head h2 {
  font-size: 20px;
  margin-bottom: 6px;
}

.source-head p {
  font-size: 14.5px;
  color: var(--text-secondary);
}

@media (max-width: 780px) {
  .download-grid {
    grid-template-columns: 1fr;
  }
}
</style>
