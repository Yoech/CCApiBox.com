<script setup>
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();
const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];
</script>

<template>
  <div class="container">
    <section class="page-hero">
      <span class="section-kicker">{{ t.featuresPage.kicker }}</span>
      <h1>{{ t.featuresPage.title }}</h1>
      <p>{{ t.featuresPage.subtitle }}</p>
    </section>

    <section class="methods-banner card">
      <h2>{{ t.featuresPage.methodsTitle }}</h2>
      <p>{{ t.featuresPage.methodsDesc }}</p>
      <div class="methods-list">
        <span v-for="m in methods" :key="m" class="method-pill method-lg" :class="`method-${m}`">
          {{ m }}
        </span>
      </div>
    </section>

    <section class="groups-grid">
      <article v-for="group in t.featuresPage.groups" :key="group.title" class="card group-card">
        <span class="group-tag">{{ group.tag }}</span>
        <h3>{{ group.title }}</h3>
        <ul class="group-list">
          <li v-for="pt in group.points" :key="pt">{{ pt }}</li>
        </ul>
      </article>
    </section>
  </div>
</template>

<style scoped>
.methods-banner {
  text-align: center;
  margin-bottom: 32px;
  padding: 32px 24px;
}

.methods-banner h2 {
  font-size: 22px;
  margin-bottom: 10px;
}

.methods-banner p {
  max-width: 640px;
  margin: 0 auto 20px;
  color: var(--text-secondary);
  font-size: 15px;
}

.methods-list {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}

.method-lg {
  font-size: 13px;
  padding: 6px 14px;
  border-radius: 8px;
}

.groups-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
  padding-bottom: 56px;
}

.group-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 3px 9px;
  border-radius: 999px;
  margin-bottom: 12px;
}

.group-card h3 {
  font-size: 20px;
  margin-bottom: 14px;
}

.group-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.group-list li {
  position: relative;
  padding-left: 18px;
  font-size: 14.5px;
  color: var(--text-secondary);
  line-height: 1.65;
}

.group-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

@media (max-width: 820px) {
  .groups-grid {
    grid-template-columns: 1fr;
  }
}
</style>
