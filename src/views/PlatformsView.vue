<script setup>
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();

const treeSnippet = `CCApiBox/
├── packages/
│   ├── core/        # Types, {{variable}} interpolation, cURL generator, PlatformAdapter
│   └── ui/          # Shared Vue 3 Postman-style API workbench UI
└── apps/
    ├── desktop/     # Windows, macOS & Linux (Electron + IPC native HTTP + local JSON)
    └── extension/   # Chrome & Edge MV3 extension (Service Worker HTTP + chrome.storage)`;
</script>

<template>
  <div class="container">
    <section class="page-hero">
      <span class="section-kicker">{{ t.platformsPage.kicker }}</span>
      <h1>{{ t.platformsPage.title }}</h1>
      <p>{{ t.platformsPage.subtitle }}</p>
    </section>

    <section class="table-wrap card">
      <table class="platform-table">
        <thead>
          <tr>
            <th v-for="head in t.platformsPage.tableHeaders" :key="head">{{ head }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in t.platformsPage.rows" :key="row[0]">
            <td v-for="(cell, idx) in row" :key="idx" :class="{ 'cell-strong': idx === 0 }">
              {{ cell }}
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="arch-section">
      <div class="card">
        <h2>{{ t.platformsPage.archTitle }}</h2>
        <p class="arch-desc">{{ t.platformsPage.archDesc }}</p>
        <pre class="code-block">{{ treeSnippet }}</pre>
      </div>
    </section>
  </div>
</template>

<style scoped>
.table-wrap {
  overflow-x: auto;
  padding: 0;
  margin-bottom: 32px;
}

.platform-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 680px;
  font-size: 14px;
}

.platform-table th,
.platform-table td {
  padding: 15px 18px;
  text-align: left;
  border-bottom: 1px solid var(--border);
}

.platform-table th {
  background: var(--bg-elevated);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
}

.platform-table tbody tr:last-child td {
  border-bottom: none;
}

.platform-table td {
  color: var(--text-secondary);
}

.cell-strong {
  color: var(--text-primary) !important;
  font-weight: 700;
}

.arch-section {
  padding-bottom: 56px;
}

.arch-section h2 {
  font-size: 22px;
  margin-bottom: 10px;
}

.arch-desc {
  color: var(--text-secondary);
  margin-bottom: 18px;
  font-size: 15px;
}
</style>
