<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '../stores/i18n.js';

const { t } = useI18n();

const environments = {
  production: {
    name: 'Production',
    baseUrl: 'https://api.ccapibox.com/v1',
    token: 'cc_live_9f8a7b6c5d4e'
  },
  local: {
    name: 'Local Dev',
    baseUrl: 'http://localhost:8080/v1',
    token: 'cc_dev_local_token'
  }
};

const sampleRequests = [
  {
    id: 'get-workspace',
    name: 'Get Workspace',
    method: 'GET',
    url: '{{baseUrl}}/workspaces/default',
    headers: [
      { key: 'Accept', value: 'application/json' },
      { key: 'Authorization', value: 'Bearer {{token}}' }
    ],
    body: '',
    response: {
      status: 200,
      statusText: 'OK',
      timeMs: 42,
      size: '318 B',
      json: {
        id: 'ws_ccapibox_01',
        name: 'CCApiBox Local Workspace',
        storage: 'local-first',
        corsBypassed: true,
        platforms: ['Windows', 'macOS', 'Linux', 'Chrome', 'Edge']
      }
    }
  },
  {
    id: 'create-order',
    name: 'Create Deployment',
    method: 'POST',
    url: '{{baseUrl}}/deployments',
    headers: [
      { key: 'Content-Type', value: 'application/json' },
      { key: 'Authorization', value: 'Bearer {{token}}' }
    ],
    body: JSON.stringify(
      {
        service: 'billing-api',
        version: '2.4.0',
        region: 'ap-east-1',
        dryRun: false
      },
      null,
      2
    ),
    response: {
      status: 201,
      statusText: 'Created',
      timeMs: 86,
      size: '274 B',
      json: {
        ok: true,
        deploymentId: 'dep_01j9x7m2k',
        status: 'queued',
        triggeredBy: 'CCApiBox v0.1.0'
      }
    }
  },
  {
    id: 'delete-session',
    name: 'Revoke Session',
    method: 'DELETE',
    url: '{{baseUrl}}/sessions/cur_9812',
    headers: [
      { key: 'Accept', value: 'application/json' },
      { key: 'X-API-Key', value: '{{token}}' }
    ],
    body: '',
    response: {
      status: 200,
      statusText: 'OK',
      timeMs: 31,
      size: '112 B',
      json: {
        revoked: true,
        sessionId: 'cur_9812',
        timestamp: '2026-12-05T14:10:00Z'
      }
    }
  }
];

const activeEnvKey = ref('production');
const activeReqId = ref('get-workspace');
const activeReqTab = ref('headers');
const resView = ref('pretty');
const sending = ref(false);
const copiedCurl = ref(false);
const liveLatency = ref(42);

const activeEnv = computed(() => environments[activeEnvKey.value]);
const activeReq = computed(() => sampleRequests.find((r) => r.id === activeReqId.value) || sampleRequests[0]);

function interpolate(str) {
  return str
    .replaceAll('{{baseUrl}}', activeEnv.value.baseUrl)
    .replaceAll('{{token}}', activeEnv.value.token);
}

const resolvedUrl = computed(() => interpolate(activeReq.value.url));

const responseText = computed(() => {
  const data = activeReq.value.response.json;
  return resView.value === 'pretty' ? JSON.stringify(data, null, 2) : JSON.stringify(data);
});

function selectRequest(req) {
  activeReqId.value = req.id;
  activeReqTab.value = req.body ? 'body' : 'headers';
  liveLatency.value = req.response.timeMs;
}

function triggerSend() {
  if (sending.value) return;
  sending.value = true;
  const jitter = Math.floor(Math.random() * 18) - 6;
  setTimeout(() => {
    liveLatency.value = Math.max(14, activeReq.value.response.timeMs + jitter);
    sending.value = false;
  }, 260);
}

async function copyCurl() {
  const req = activeReq.value;
  const lines = [`curl -X ${req.method} '${resolvedUrl.value}'`];
  for (const h of req.headers) {
    lines.push(`  -H '${h.key}: ${interpolate(h.value)}'`);
  }
  if (req.body) {
    lines.push(`  -d '${req.body.replace(/\s+/g, ' ')}'`);
  }
  const cmd = lines.join(' \\\n');
  try {
    await navigator.clipboard.writeText(cmd);
  } catch {
    // ignore clipboard restrictions
  }
  copiedCurl.value = true;
  setTimeout(() => {
    copiedCurl.value = false;
  }, 1800);
}
</script>

<template>
  <div class="workbench-shell">
    <!-- Titlebar -->
    <div class="wb-titlebar">
      <div class="wb-dots">
        <span class="dot dot-red" />
        <span class="dot dot-yellow" />
        <span class="dot dot-green" />
      </div>
      <div class="wb-title-center">
        <img src="/logo.png" alt="" class="wb-mini-logo" />
        <span>CCApiBox — {{ t.mockup.title }}</span>
      </div>
      <div class="wb-env-picker">
        <span class="wb-env-label">{{ t.mockup.envLabel }}:</span>
        <select v-model="activeEnvKey" class="wb-select" aria-label="Environment">
          <option value="production">Production</option>
          <option value="local">Local Dev</option>
        </select>
      </div>
    </div>

    <!-- Main Workbench Body -->
    <div class="wb-body">
      <!-- Left Rail + Collections Sidebar -->
      <aside class="wb-sidebar">
        <div class="wb-sidebar-head">
          <span>{{ t.mockup.collections }}</span>
          <span class="wb-count">3</span>
        </div>
        <div class="wb-folder-title">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
          <span>Core API</span>
        </div>
        <div class="wb-req-list">
          <button
            v-for="req in sampleRequests"
            :key="req.id"
            type="button"
            class="wb-req-item"
            :class="{ active: req.id === activeReq.id }"
            @click="selectRequest(req)"
          >
            <span class="method-pill" :class="`method-${req.method}`">{{ req.method }}</span>
            <span class="wb-req-name">{{ req.name }}</span>
          </button>
        </div>

        <div class="wb-env-box">
          <div class="wb-env-box-title">{{ t.mockup.environments }}</div>
          <div class="wb-var-row">
            <code>baseUrl</code>
            <span class="wb-var-val">{{ activeEnv.baseUrl }}</span>
          </div>
          <div class="wb-var-row">
            <code>token</code>
            <span class="wb-var-val">{{ activeEnv.token.slice(0, 12) }}…</span>
          </div>
        </div>
      </aside>

      <!-- Right Request & Response Panes -->
      <div class="wb-main">
        <!-- Request URL Bar -->
        <div class="wb-url-bar">
          <span class="method-pill wb-method-box" :class="`method-${activeReq.method}`">
            {{ activeReq.method }}
          </span>
          <div class="wb-url-display" :title="resolvedUrl">
            <span class="wb-url-raw">{{ activeReq.url }}</span>
            <span class="wb-url-resolved">→ {{ resolvedUrl }}</span>
          </div>
          <button type="button" class="wb-curl-btn" @click="copyCurl">
            {{ copiedCurl ? t.mockup.copied : t.mockup.copyCurl }}
          </button>
          <button type="button" class="wb-send-btn" :disabled="sending" @click="triggerSend">
            {{ sending ? t.mockup.sending : t.mockup.send }}
          </button>
        </div>

        <!-- Request Tabs -->
        <div class="wb-tabs">
          <button
            type="button"
            class="wb-tab"
            :class="{ active: activeReqTab === 'headers' }"
            @click="activeReqTab = 'headers'"
          >
            {{ t.mockup.headers }} ({{ activeReq.headers.length }})
          </button>
          <button
            type="button"
            class="wb-tab"
            :class="{ active: activeReqTab === 'body' }"
            @click="activeReqTab = 'body'"
          >
            {{ t.mockup.body }}
          </button>
        </div>

        <!-- Request Content -->
        <div class="wb-req-pane">
          <div v-if="activeReqTab === 'headers'" class="wb-kv-table">
            <div v-for="h in activeReq.headers" :key="h.key" class="wb-kv-row">
              <span class="wb-kv-key">{{ h.key }}</span>
              <span class="wb-kv-val">{{ interpolate(h.value) }}</span>
            </div>
          </div>
          <pre v-else class="wb-code">{{ activeReq.body || '// No request body for this HTTP method' }}</pre>
        </div>

        <!-- Response Header -->
        <div class="wb-res-bar">
          <div class="wb-res-meta">
            <span class="wb-res-label">{{ t.mockup.response }}</span>
            <span class="wb-status-ok">{{ activeReq.response.status }} {{ activeReq.response.statusText }}</span>
            <span class="wb-meta-chip">{{ liveLatency }} ms</span>
            <span class="wb-meta-chip">{{ activeReq.response.size }}</span>
          </div>
          <div class="wb-view-switch">
            <button
              type="button"
              class="wb-view-btn"
              :class="{ active: resView === 'pretty' }"
              @click="resView = 'pretty'"
            >
              {{ t.mockup.pretty }}
            </button>
            <button
              type="button"
              class="wb-view-btn"
              :class="{ active: resView === 'raw' }"
              @click="resView = 'raw'"
            >
              {{ t.mockup.raw }}
            </button>
          </div>
        </div>

        <!-- Response Body -->
        <div class="wb-res-pane" :class="{ loading: sending }">
          <pre class="wb-code">{{ responseText }}</pre>
        </div>
      </div>
    </div>

    <div class="wb-hint">{{ t.mockup.hint }}</div>
  </div>
</template>

<style scoped>
.workbench-shell {
  margin-top: 44px;
  border-radius: 16px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  box-shadow: var(--shadow-window);
  overflow: hidden;
  text-align: left;
}

.wb-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: var(--bg-rail);
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.wb-dots {
  display: flex;
  gap: 7px;
}

.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.dot-red { background: #ff5f56; }
.dot-yellow { background: #ffbd2e; }
.dot-green { background: #27c93f; }

.wb-title-center {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.wb-mini-logo {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.wb-env-picker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-secondary);
}

.wb-select {
  background: var(--bg-subtle);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 12px;
  font-family: var(--font-sans);
}

.wb-body {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 360px;
}

.wb-sidebar {
  background: var(--bg-elevated);
  border-right: 1px solid var(--border);
  padding: 12px;
  display: flex;
  flex-direction: column;
}

.wb-sidebar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.wb-count {
  background: var(--bg-subtle);
  padding: 1px 6px;
  border-radius: 999px;
}

.wb-folder-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.wb-req-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wb-req-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px;
  border-radius: 8px;
  font-size: 12.5px;
  color: var(--text-secondary);
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.wb-req-item:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.wb-req-item.active {
  background: var(--accent-soft);
  color: var(--text-primary);
}

.wb-req-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-env-box {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  font-size: 11.5px;
}

.wb-env-box-title {
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 6px;
}

.wb-var-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.wb-var-row code {
  color: var(--accent);
  font-size: 11px;
}

.wb-var-val {
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.wb-url-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.wb-method-box {
  padding: 5px 10px;
  font-size: 12px;
}

.wb-url-display {
  flex: 1;
  min-width: 180px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 6px 10px;
  font-family: var(--font-mono);
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
}

.wb-url-raw {
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-url-resolved {
  color: var(--text-muted);
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-curl-btn {
  height: 34px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}

.wb-curl-btn:hover {
  color: var(--text-primary);
  background: var(--bg-subtle);
}

.wb-send-btn {
  height: 34px;
  padding: 0 16px;
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font-size: 12.5px;
  font-weight: 700;
}

.wb-send-btn:hover {
  background: var(--accent-hover);
}

.wb-tabs {
  display: flex;
  gap: 4px;
  padding: 0 14px;
  border-bottom: 1px solid var(--border);
}

.wb-tab {
  padding: 8px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  border-bottom: 2px solid transparent;
}

.wb-tab.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.wb-req-pane {
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
  min-height: 86px;
}

.wb-kv-table {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wb-kv-row {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 12px;
  padding: 5px 8px;
  border-radius: 6px;
  background: var(--bg-elevated);
}

.wb-kv-key {
  color: var(--accent);
  font-weight: 600;
}

.wb-kv-val {
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-res-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 14px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.wb-res-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}

.wb-res-label {
  font-weight: 700;
  color: var(--text-secondary);
}

.wb-status-ok {
  color: var(--method-get);
  font-family: var(--font-mono);
  font-weight: 700;
}

.wb-meta-chip {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--text-muted);
}

.wb-view-switch {
  display: inline-flex;
  background: var(--bg-subtle);
  border-radius: 6px;
  padding: 2px;
}

.wb-view-btn {
  padding: 3px 9px;
  border-radius: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--text-secondary);
}

.wb-view-btn.active {
  background: var(--bg-surface);
  color: var(--text-primary);
}

.wb-res-pane {
  padding: 12px 14px;
  background: var(--code-bg);
  transition: opacity 0.15s ease;
}

.wb-res-pane.loading {
  opacity: 0.45;
}

.wb-code {
  font-size: 12.5px;
  line-height: 1.6;
  overflow-x: auto;
  color: var(--text-primary);
  margin: 0;
}

.wb-hint {
  padding: 9px 14px;
  font-size: 12px;
  color: var(--text-muted);
  background: var(--bg-rail);
  border-top: 1px solid var(--border);
  text-align: center;
}

@media (max-width: 820px) {
  .wb-body {
    grid-template-columns: 1fr;
  }

  .wb-sidebar {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }

  .wb-env-box {
    margin-top: 10px;
  }

  .wb-kv-row {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
