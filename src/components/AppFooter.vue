<script setup>
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <RouterLink to="/" class="brand-row">
          <img src="/logo.png" alt="CCApiBox Logo" class="brand-logo" />
          <span class="brand-name">{{ t.brand.name }}</span>
        </RouterLink>
        <p class="footer-desc">{{ t.footer.desc }}</p>
      </div>

      <div class="footer-col">
        <h4>{{ t.footer.product }}</h4>
        <RouterLink to="/features">{{ t.nav.features }}</RouterLink>
        <RouterLink to="/platforms">{{ t.nav.platforms }}</RouterLink>
        <RouterLink to="/download">{{ t.nav.download }}</RouterLink>
      </div>

      <div class="footer-col">
        <h4>{{ t.footer.resources }}</h4>
        <RouterLink to="/docs">{{ t.nav.docs }}</RouterLink>
        <a href="https://github.com/Yoech/ccapibox" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://github.com/Yoech/ccapibox/releases" target="_blank" rel="noopener noreferrer">
          {{ t.footer.releases }}
        </a>
      </div>

      <div class="footer-col">
        <h4>{{ t.footer.legal }}</h4>
        <RouterLink to="/privacy">{{ t.nav.privacy }}</RouterLink>
        <a href="https://github.com/Yoech/ccapibox/issues" target="_blank" rel="noopener noreferrer">
          {{ t.footer.issues }}
        </a>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>{{ t.footer.copyright }}</span>
      <span class="footer-domain">https://www.ccapibox.com</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border);
  background: var(--bg-surface);
  padding: 56px 0 32px;
  margin-top: 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 36px;
  margin-bottom: 40px;
}

.brand-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 17px;
  margin-bottom: 12px;
}

.brand-logo {
  width: 28px;
  height: 28px;
  border-radius: 6px;
}

.footer-desc {
  max-width: 340px;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.7;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-col h4 {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.footer-col a {
  font-size: 14px;
  color: var(--text-secondary);
  transition: color 0.15s ease;
}

.footer-col a:hover {
  color: var(--accent);
}

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 13px;
  color: var(--text-muted);
}

.footer-domain {
  font-family: var(--font-mono);
  font-size: 12px;
}

@media (max-width: 820px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 520px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
