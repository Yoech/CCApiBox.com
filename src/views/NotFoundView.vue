<script setup>
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();
</script>

<template>
  <div class="container not-found">
    <h1>{{ t.notFound.title }}</h1>
    <p>{{ t.notFound.desc }}</p>
    <RouterLink to="/" class="btn btn-primary">{{ t.notFound.backHome }}</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
  padding: 120px 24px;
}

.not-found h1 {
  font-size: 36px;
  margin-bottom: 12px;
}

.not-found p {
  color: var(--text-secondary);
  margin-bottom: 26px;
}
</style>
