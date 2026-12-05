<script setup>
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();
</script>

<template>
  <div class="container privacy-container">
    <section class="page-hero">
      <span class="section-kicker">{{ t.privacyPage.kicker }}</span>
      <h1>{{ t.privacyPage.title }}</h1>
      <p>{{ t.privacyPage.updated }}</p>
    </section>

    <article class="card privacy-card">
      <p class="privacy-intro">{{ t.privacyPage.intro }}</p>

      <div v-for="sec in t.privacyPage.sections" :key="sec.title" class="privacy-block">
        <h2>{{ sec.title }}</h2>
        <p>{{ sec.body }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.privacy-container {
  max-width: 860px;
}

.privacy-card {
  padding: 32px;
  margin-bottom: 56px;
}

.privacy-intro {
  font-size: 15.5px;
  color: var(--text-primary);
  line-height: 1.75;
  padding-bottom: 20px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.privacy-block {
  margin-bottom: 22px;
}

.privacy-block:last-child {
  margin-bottom: 0;
}

.privacy-block h2 {
  font-size: 18px;
  margin-bottom: 8px;
}

.privacy-block p {
  font-size: 14.5px;
  color: var(--text-secondary);
  line-height: 1.75;
}
</style>
