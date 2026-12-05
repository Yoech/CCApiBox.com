<script setup>
import ApiWorkbenchPreview from '../components/ApiWorkbenchPreview.vue';
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();
</script>

<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-glow" aria-hidden="true" />
      <div class="container hero-inner">
        <div class="hero-badge">
          <span class="badge-dot" />
          <span>{{ t.hero.badge }}</span>
        </div>

        <h1 class="hero-title">
          {{ t.hero.titleLine1 }}
          <span class="hero-highlight">{{ t.hero.titleHighlight }}</span>
        </h1>

        <p class="hero-subtitle">{{ t.hero.subtitle }}</p>

        <div class="hero-actions">
          <RouterLink to="/download" class="btn btn-primary">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{{ t.hero.ctaDownload }}</span>
          </RouterLink>

          <RouterLink to="/features" class="btn btn-secondary">
            {{ t.hero.ctaFeatures }}
          </RouterLink>

          <a
            href="https://github.com/Yoech/ccapibox"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-secondary"
          >
            {{ t.hero.ctaGithub }}
          </a>
        </div>

        <div class="trust-pills">
          <span v-for="pill in t.hero.trustPills" :key="pill" class="trust-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {{ pill }}
          </span>
        </div>

        <!-- Interactive Live Workbench Preview -->
        <ApiWorkbenchPreview />
      </div>
    </section>

    <!-- Core Highlights -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">{{ t.highlights.kicker }}</span>
          <h2 class="section-title">{{ t.highlights.title }}</h2>
          <p class="section-subtitle">{{ t.highlights.subtitle }}</p>
        </div>

        <div class="features-grid">
          <article v-for="item in t.highlights.items" :key="item.title" class="card feature-card">
            <div class="feature-icon">
              <svg v-if="item.icon === 'bolt'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <svg v-else-if="item.icon === 'braces'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
                <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
              </svg>
              <svg v-else-if="item.icon === 'shield'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <svg v-else-if="item.icon === 'layers'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              <svg v-else-if="item.icon === 'terminal'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Cross-Platform Section -->
    <section class="section surface-band">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">{{ t.platformsSection.kicker }}</span>
          <h2 class="section-title">{{ t.platformsSection.title }}</h2>
          <p class="section-subtitle">{{ t.platformsSection.subtitle }}</p>
        </div>

        <div class="platform-grid">
          <div v-for="p in t.platformsSection.cards" :key="p.id" class="card platform-card">
            <div class="platform-top">
              <h3>{{ p.name }}</h3>
              <span class="platform-badge">{{ p.badge }}</span>
            </div>
            <p>{{ p.desc }}</p>
          </div>
        </div>

        <div class="section-footer-action">
          <RouterLink to="/platforms" class="btn btn-secondary">
            {{ t.platformsSection.viewAll }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Keyboard Shortcuts Strip -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">{{ t.shortcutsSection.kicker }}</span>
          <h2 class="section-title">{{ t.shortcutsSection.title }}</h2>
          <p class="section-subtitle">{{ t.shortcutsSection.subtitle }}</p>
        </div>

        <div class="shortcuts-row">
          <div v-for="sc in t.shortcutsSection.items" :key="sc.keys" class="card shortcut-card">
            <span class="kbd shortcut-kbd">{{ sc.keys }}</span>
            <span class="shortcut-label">{{ sc.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Banner -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-box">
          <h2>{{ t.cta.title }}</h2>
          <p>{{ t.cta.subtitle }}</p>
          <div class="cta-actions">
            <RouterLink to="/download" class="btn btn-primary">{{ t.cta.primary }}</RouterLink>
            <RouterLink to="/docs" class="btn btn-secondary">{{ t.cta.secondary }}</RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  position: relative;
  padding: 68px 0 44px;
  overflow: hidden;
}

.hero-glow {
  position: absolute;
  top: -140px;
  left: 50%;
  transform: translateX(-50%);
  width: 780px;
  height: 420px;
  background: radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

.hero-inner {
  position: relative;
  z-index: 1;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 22px;
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}

.hero-title {
  font-size: clamp(36px, 5.4vw, 60px);
  line-height: 1.12;
  font-weight: 800;
  letter-spacing: -0.035em;
  max-width: 880px;
  margin: 0 auto 20px;
}

.hero-highlight {
  color: var(--accent);
}

.hero-subtitle {
  max-width: 720px;
  margin: 0 auto 30px;
  font-size: 17px;
  line-height: 1.75;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.trust-pills {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 13.5px;
  color: var(--text-secondary);
}

.trust-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.trust-pill svg {
  color: var(--method-get);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.feature-card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}

.feature-card p {
  font-size: 14.5px;
  color: var(--text-secondary);
  line-height: 1.68;
}

.feature-icon {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--accent-soft);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.surface-band {
  background: var(--bg-surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.platform-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.platform-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.platform-card h3 {
  font-size: 18px;
  font-weight: 700;
}

.platform-badge {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 3px 9px;
  border-radius: 999px;
}

.platform-card p {
  font-size: 14.5px;
  color: var(--text-secondary);
}

.section-footer-action {
  margin-top: 32px;
  text-align: center;
}

.shortcuts-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.shortcut-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.shortcut-kbd {
  font-size: 13px;
  padding: 5px 11px;
}

.shortcut-label {
  font-size: 15px;
  color: var(--text-secondary);
}

.cta-section {
  padding-top: 24px;
}

.cta-box {
  background: linear-gradient(135deg, var(--accent-soft), var(--bg-surface) 60%);
  border: 1px solid var(--border-strong);
  border-radius: 22px;
  padding: 52px 32px;
  text-align: center;
}

.cta-box h2 {
  font-size: clamp(26px, 3.6vw, 36px);
  font-weight: 800;
  margin-bottom: 12px;
}

.cta-box p {
  max-width: 600px;
  margin: 0 auto 28px;
  color: var(--text-secondary);
  font-size: 16px;
}

.cta-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 960px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 720px) {
  .features-grid,
  .platform-grid,
  .shortcuts-row {
    grid-template-columns: 1fr;
  }

  .cta-box {
    padding: 36px 20px;
  }
}
</style>
