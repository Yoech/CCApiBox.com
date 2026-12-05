<script setup>
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();
</script>

<template>
  <div class="container docs-container">
    <section class="page-hero">
      <span class="section-kicker">{{ t.docsPage.kicker }}</span>
      <h1>{{ t.docsPage.title }}</h1>
      <p>{{ t.docsPage.subtitle }}</p>
    </section>

    <div class="docs-list">
      <article
        v-for="sec in t.docsPage.sections"
        :id="sec.id"
        :key="sec.id"
        class="card doc-section"
      >
        <h2>{{ sec.title }}</h2>
        <p>{{ sec.body }}</p>
        <pre v-if="sec.code" class="code-block">{{ sec.code }}</pre>
      </article>
    </div>
  </div>
</template>

<style scoped>
.docs-container {
  max-width: 920px;
}

.docs-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 56px;
}

.doc-section {
  scroll-margin-top: 84px;
}

.doc-section h2 {
  font-size: 20px;
  margin-bottom: 10px;
}

.doc-section p {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.72;
  margin-bottom: 14px;
}

.doc-section p:last-child {
  margin-bottom: 0;
}
</style>
