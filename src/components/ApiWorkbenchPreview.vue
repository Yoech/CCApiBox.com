<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '../stores/i18n.js';
import { useTheme } from '../stores/theme.js';

const { locale, t } = useI18n();
const { theme, toggleTheme } = useTheme();

const environments = [
  {
    id: 'env_default',
    name: 'Default (JSONPlaceholder)',
    variables: [
      { key: 'baseUrl', value: 'https://jsonplaceholder.typicode.com', enabled: true },
      { key: 'postId', value: '1', enabled: true }
    ]
  },
  {
    id: 'env_local',
    name: 'Local Dev',
    variables: [
      { key: 'baseUrl', value: 'http://localhost:3000', enabled: true },
      { key: 'postId', value: '1', enabled: true },
      { key: 'token', value: 'demo-token-123', enabled: true }
    ]
  }
];

const defaultRequests = [
  {
    id: 'req_get_post',
    name: 'Get Single Post',
    method: 'GET',
    url: '{{baseUrl}}/posts/{{postId}}',
    params: [],
    headers: [{ key: 'Accept', value: 'application/json', description: 'Response format', enabled: true }],
    auth: { type: 'none' },
    bodyMode: 'none',
    bodyRaw: '',
    response: {
      status: 200,
      statusText: 'OK',
      timeMs: 42,
      size: '292 B',
      headers: [
        { key: 'content-type', value: 'application/json; charset=utf-8' },
        { key: 'cache-control', value: 'max-age=43200' },
        { key: 'x-powered-by', value: 'Express' }
      ],
      json: {
        userId: 1,
        id: 1,
        title: 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
        body: 'quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam'
      }
    }
  },
  {
    id: 'req_list_comments',
    name: 'List Comments by Post',
    method: 'GET',
    url: '{{baseUrl}}/comments',
    params: [{ key: 'postId', value: '1', description: 'Filter by post ID', enabled: true }],
    headers: [{ key: 'Accept', value: 'application/json', description: '', enabled: true }],
    auth: { type: 'none' },
    bodyMode: 'none',
    bodyRaw: '',
    response: {
      status: 200,
      statusText: 'OK',
      timeMs: 58,
      size: '418 B',
      headers: [
        { key: 'content-type', value: 'application/json; charset=utf-8' },
        { key: 'x-total-count', value: '5' }
      ],
      json: [
        {
          postId: 1,
          id: 1,
          name: 'id labore ex et quam laborum',
          email: 'Eliseo@gardner.biz',
          body: 'laudantium enim quasi est quidem magnam voluptate ipsam eos'
        }
      ]
    }
  },
  {
    id: 'req_create_post',
    name: 'Create New Post',
    method: 'POST',
    url: '{{baseUrl}}/posts',
    params: [],
    headers: [
      { key: 'Accept', value: 'application/json', description: '', enabled: true },
      { key: 'Content-Type', value: 'application/json', description: 'JSON payload', enabled: true }
    ],
    auth: { type: 'bearer', token: '{{token}}' },
    bodyMode: 'json',
    bodyRaw: JSON.stringify(
      {
        title: 'Hello CCApiBox',
        body: 'Testing Postman-like API client',
        userId: 1
      },
      null,
      2
    ),
    response: {
      status: 201,
      statusText: 'Created',
      timeMs: 84,
      size: '104 B',
      headers: [
        { key: 'content-type', value: 'application/json; charset=utf-8' },
        { key: 'location', value: 'https://jsonplaceholder.typicode.com/posts/101' }
      ],
      json: {
        id: 101,
        title: 'Hello CCApiBox',
        body: 'Testing Postman-like API client',
        userId: 1
      }
    }
  },
  {
    id: 'req_delete_post',
    name: 'Delete Post',
    method: 'DELETE',
    url: '{{baseUrl}}/posts/1',
    params: [],
    headers: [{ key: 'Accept', value: 'application/json', description: '', enabled: true }],
    auth: { type: 'none' },
    bodyMode: 'none',
    bodyRaw: '',
    response: {
      status: 200,
      statusText: 'OK',
      timeMs: 36,
      size: '2 B',
      headers: [{ key: 'content-type', value: 'application/json; charset=utf-8' }],
      json: {}
    }
  }
];

const activeRail = ref('collections');
const sidebarCollapsed = ref(false);
const collectionExpanded = ref(true);
const searchQuery = ref('');
const activeEnvId = ref('env_default');
const openTabIds = ref(['req_get_post', 'req_create_post']);
const activeReqId = ref('req_get_post');
const activeReqTab = ref('params');
const activeResTab = ref('body');
const resView = ref('pretty');
const sending = ref(false);
const copiedCurl = ref(false);
const savedToast = ref(false);
const liveLatency = ref(42);
const historyList = ref([
  { id: 'h1', method: 'GET', url: 'https://jsonplaceholder.typicode.com/posts/1', status: 200, reqId: 'req_get_post' }
]);

const activeEnv = computed(() => environments.find((e) => e.id === activeEnvId.value) || null);
const activeReq = computed(() => defaultRequests.find((r) => r.id === activeReqId.value) || defaultRequests[0]);
const openTabs = computed(() =>
  openTabIds.value.map((id) => defaultRequests.find((r) => r.id === id)).filter(Boolean)
);
const filteredRequests = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return defaultRequests;
  return defaultRequests.filter(
    (r) => r.name.toLowerCase().includes(q) || r.url.toLowerCase().includes(q) || r.method.toLowerCase().includes(q)
  );
});

function interpolate(str) {
  if (!str || !activeEnv.value) return str || '';
  let out = str;
  for (const v of activeEnv.value.variables) {
    if (v.enabled) {
      out = out.replaceAll(`{{${v.key}}}`, v.value);
    }
  }
  return out;
}

const resolvedUrl = computed(() => {
  let u = interpolate(activeReq.value.url);
  if (activeReq.value.params.length > 0) {
    const qs = activeReq.value.params.map((p) => `${p.key}=${interpolate(p.value)}`).join('&');
    u += (u.includes('?') ? '&' : '?') + qs;
  }
  return u;
});

const responseText = computed(() => {
  const data = activeReq.value.response.json;
  return resView.value === 'pretty' ? JSON.stringify(data, null, 2) : JSON.stringify(data);
});

function selectRail(rail) {
  if (activeRail.value === rail && !sidebarCollapsed.value) {
    return;
  }
  activeRail.value = rail;
  sidebarCollapsed.value = false;
}

function openRequest(req) {
  if (!openTabIds.value.includes(req.id)) {
    openTabIds.value.push(req.id);
  }
  activeReqId.value = req.id;
  activeReqTab.value = req.bodyMode !== 'none' ? 'body' : req.params.length ? 'params' : 'headers';
  liveLatency.value = req.response.timeMs;
}

function closeTab(id) {
  if (openTabIds.value.length <= 1) return;
  const idx = openTabIds.value.indexOf(id);
  if (idx === -1) return;
  openTabIds.value.splice(idx, 1);
  if (activeReqId.value === id) {
    activeReqId.value = openTabIds.value[Math.max(0, idx - 1)];
  }
}

function triggerSend() {
  if (sending.value) return;
  sending.value = true;
  const jitter = Math.floor(Math.random() * 16) - 6;
  setTimeout(() => {
    liveLatency.value = Math.max(14, activeReq.value.response.timeMs + jitter);
    historyList.value.unshift({
      id: `h_${Date.now()}`,
      method: activeReq.value.method,
      url: resolvedUrl.value,
      status: activeReq.value.response.status,
      reqId: activeReq.value.id
    });
    if (historyList.value.length > 8) historyList.value.pop();
    sending.value = false;
  }, 240);
}

function triggerSave() {
  savedToast.value = true;
  setTimeout(() => {
    savedToast.value = false;
  }, 1400);
}

async function copyCurl() {
  const req = activeReq.value;
  const lines = [`curl -X ${req.method} '${resolvedUrl.value}'`];
  for (const h of req.headers) {
    lines.push(`  -H '${h.key}: ${interpolate(h.value)}'`);
  }
  if (req.bodyRaw) {
    lines.push(`  -d '${req.bodyRaw.replace(/\s+/g, ' ')}'`);
  }
  try {
    await navigator.clipboard.writeText(lines.join(' \\\n'));
  } catch {
    // ignore
  }
  copiedCurl.value = true;
  setTimeout(() => {
    copiedCurl.value = false;
  }, 1600);
}
</script>

<template>
  <div class="workbench-shell">
    <!-- Real CCApiBox Topbar -->
    <div class="wb-topbar">
      <div class="wb-topbar-left">
        <img src="/logo.png" alt="CCApiBox" class="wb-brand-logo" />
        <span class="wb-brand-name">CCApiBox</span>
        <span class="wb-brand-ver">v0.1.0</span>
      </div>

      <div class="wb-topbar-right">
        <div class="wb-env-picker">
          <span class="wb-env-label">Env:</span>
          <select v-model="activeEnvId" class="wb-top-select" aria-label="Environment">
            <option value="">No Env</option>
            <option v-for="env in environments" :key="env.id" :value="env.id">
              {{ env.name }}
            </option>
          </select>
        </div>
        <span class="wb-top-chip">{{ locale.toUpperCase() }}</span>
        <span class="wb-top-btn">⚙</span>
        <button type="button" class="wb-top-btn" @click="toggleTheme">
          {{ theme === 'dark' ? '☀' : '☾' }}
        </button>
      </div>
    </div>

    <!-- Real CCApiBox 3-Column Body: Activity Rail + Sidebar + Main Area -->
    <div class="wb-workspace-body">
      <!-- Left Activity Rail (64px) -->
      <nav class="wb-rail">
        <button
          type="button"
          class="wb-rail-btn"
          :class="{ active: activeRail === 'collections' && !sidebarCollapsed }"
          @click="selectRail('collections')"
        >
          <span class="wb-rail-ico">📁</span>
          <span class="wb-rail-txt">{{ t.mockup.collections }}</span>
        </button>
        <button
          type="button"
          class="wb-rail-btn"
          :class="{ active: activeRail === 'environments' && !sidebarCollapsed }"
          @click="selectRail('environments')"
        >
          <span class="wb-rail-ico">⚙</span>
          <span class="wb-rail-txt">{{ t.mockup.environments }}</span>
        </button>
        <button
          type="button"
          class="wb-rail-btn"
          :class="{ active: activeRail === 'history' && !sidebarCollapsed }"
          @click="selectRail('history')"
        >
          <span class="wb-rail-ico">⏱</span>
          <span class="wb-rail-txt">{{ t.mockup.history }}</span>
        </button>
        <button
          type="button"
          class="wb-rail-btn wb-rail-collapse"
          @click="sidebarCollapsed = !sidebarCollapsed"
        >
          <span class="wb-rail-ico">{{ sidebarCollapsed ? '▶' : '◀' }}</span>
        </button>
      </nav>

      <!-- Sidebar -->
      <aside v-if="!sidebarCollapsed" class="wb-sidebar">
        <template v-if="activeRail === 'collections'">
          <div class="wb-side-head">
            <input
              v-model="searchQuery"
              class="wb-search"
              placeholder="Filter requests..."
            />
            <span class="wb-plus-btn">+</span>
          </div>
          <div class="wb-side-list">
            <button
              type="button"
              class="wb-col-row"
              @click="collectionExpanded = !collectionExpanded"
            >
              <span class="wb-caret">{{ collectionExpanded ? '▾' : '▸' }}</span>
              <span class="wb-col-name">Getting Started</span>
              <span class="wb-col-plus">+</span>
            </button>
            <div v-if="collectionExpanded" class="wb-col-items">
              <button
                v-for="req in filteredRequests"
                :key="req.id"
                type="button"
                class="wb-req-row"
                :class="{ active: req.id === activeReq.id }"
                @click="openRequest(req)"
              >
                <span class="method-pill wb-method-compact" :class="`method-${req.method}`">
                  {{ req.method }}
                </span>
                <span class="wb-req-name">{{ req.name }}</span>
              </button>
            </div>
          </div>
        </template>

        <template v-else-if="activeRail === 'environments'">
          <div class="wb-side-head">
            <span class="wb-side-title">{{ t.mockup.environments }}</span>
          </div>
          <div class="wb-side-list">
            <button
              v-for="env in environments"
              :key="env.id"
              type="button"
              class="wb-req-row"
              :class="{ active: env.id === activeEnvId }"
              @click="activeEnvId = env.id"
            >
              <span class="wb-req-name">{{ env.name }}</span>
            </button>
            <div v-if="activeEnv" class="wb-env-vars">
              <div v-for="v in activeEnv.variables" :key="v.key" class="wb-env-var-line">
                <code>{{ v.key }}</code>
                <span>{{ v.value }}</span>
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="wb-side-head">
            <span class="wb-side-title">{{ t.mockup.history }} ({{ historyList.length }})</span>
          </div>
          <div class="wb-side-list">
            <button
              v-for="item in historyList"
              :key="item.id"
              type="button"
              class="wb-req-row"
              @click="openRequest(defaultRequests.find((r) => r.id === item.reqId) || defaultRequests[0])"
            >
              <span class="method-pill wb-method-compact" :class="`method-${item.method}`">
                {{ item.method }}
              </span>
              <span class="wb-req-name">{{ item.url }}</span>
              <span class="wb-hist-ok">{{ item.status }}</span>
            </button>
          </div>
        </template>
      </aside>

      <!-- Main Workbench Area -->
      <div class="wb-main">
        <!-- Multi-Tab Strip -->
        <div class="wb-tab-bar">
          <div
            v-for="tab in openTabs"
            :key="tab.id"
            class="wb-tab-item"
            :class="{ active: tab.id === activeReq.id }"
            @click="openRequest(tab)"
          >
            <span class="method-pill wb-method-compact" :class="`method-${tab.method}`">
              {{ tab.method }}
            </span>
            <span class="wb-tab-title">{{ tab.name }}</span>
            <button
              v-if="openTabs.length > 1"
              type="button"
              class="wb-tab-close"
              @click.stop="closeTab(tab.id)"
            >
              ×
            </button>
          </div>
          <button
            type="button"
            class="wb-tab-add"
            title="Open another sample"
            @click="openRequest(defaultRequests.find((r) => !openTabIds.includes(r.id)) || defaultRequests[0])"
          >
            +
          </button>
        </div>

        <!-- Request Meta Bar -->
        <div class="wb-meta-bar">
          <span class="wb-req-title">{{ activeReq.name }}</span>
          <div class="wb-meta-actions">
            <button type="button" class="wb-ghost-btn" @click="copyCurl">
              {{ copiedCurl ? t.mockup.copied : t.mockup.copyCurl }}
            </button>
            <button type="button" class="wb-ghost-btn wb-save-btn" @click="triggerSave">
              {{ savedToast ? '✓ Saved' : 'Save' }}
            </button>
          </div>
        </div>

        <!-- URL & Send Bar -->
        <div class="wb-url-bar">
          <span class="wb-method-select" :class="`method-${activeReq.method}`">
            {{ activeReq.method }} ▾
          </span>
          <div class="wb-url-input" :title="resolvedUrl">
            <span class="wb-url-raw">{{ activeReq.url }}</span>
            <span class="wb-url-resolved">{{ resolvedUrl }}</span>
          </div>
          <button type="button" class="wb-send-btn" :disabled="sending" @click="triggerSend">
            {{ sending ? t.mockup.sending : t.mockup.send }}
          </button>
        </div>

        <!-- Request Sub-Tabs -->
        <div class="wb-sub-tabs">
          <button
            type="button"
            class="wb-sub-tab"
            :class="{ active: activeReqTab === 'params' }"
            @click="activeReqTab = 'params'"
          >
            {{ t.mockup.params }}
            <span v-if="activeReq.params.length" class="wb-pill">{{ activeReq.params.length }}</span>
          </button>
          <button
            type="button"
            class="wb-sub-tab"
            :class="{ active: activeReqTab === 'auth' }"
            @click="activeReqTab = 'auth'"
          >
            {{ t.mockup.auth }}
          </button>
          <button
            type="button"
            class="wb-sub-tab"
            :class="{ active: activeReqTab === 'headers' }"
            @click="activeReqTab = 'headers'"
          >
            {{ t.mockup.headers }}
            <span v-if="activeReq.headers.length" class="wb-pill">{{ activeReq.headers.length }}</span>
          </button>
          <button
            type="button"
            class="wb-sub-tab"
            :class="{ active: activeReqTab === 'body' }"
            @click="activeReqTab = 'body'"
          >
            {{ t.mockup.body }}
          </button>
        </div>

        <!-- Request Content Pane -->
        <div class="wb-req-pane">
          <div v-if="activeReqTab === 'params'" class="wb-kv-grid">
            <div class="wb-kv-head">
              <span></span><span>Key</span><span>Value</span><span>Description</span>
            </div>
            <div v-for="p in activeReq.params" :key="p.key" class="wb-kv-row">
              <span class="wb-chk">☑</span>
              <span class="wb-kv-k">{{ p.key }}</span>
              <span class="wb-kv-v">{{ interpolate(p.value) }}</span>
              <span class="wb-kv-d">{{ p.description }}</span>
            </div>
            <div v-if="!activeReq.params.length" class="wb-kv-empty">
              Key &nbsp;·&nbsp; Value &nbsp;·&nbsp; Description
            </div>
          </div>

          <div v-else-if="activeReqTab === 'auth'" class="wb-auth-pane">
            <div class="wb-auth-row">
              <span class="wb-auth-lbl">Auth Type</span>
              <span class="wb-auth-val">
                {{ activeReq.auth.type === 'bearer' ? 'Bearer Token' : 'No Auth' }}
              </span>
            </div>
            <div v-if="activeReq.auth.type === 'bearer'" class="wb-auth-row">
              <span class="wb-auth-lbl">Token</span>
              <span class="wb-auth-val mono">{{ interpolate(activeReq.auth.token) }}</span>
            </div>
          </div>

          <div v-else-if="activeReqTab === 'headers'" class="wb-kv-grid">
            <div class="wb-kv-head">
              <span></span><span>Key</span><span>Value</span><span>Description</span>
            </div>
            <div v-for="h in activeReq.headers" :key="h.key" class="wb-kv-row">
              <span class="wb-chk">☑</span>
              <span class="wb-kv-k">{{ h.key }}</span>
              <span class="wb-kv-v">{{ interpolate(h.value) }}</span>
              <span class="wb-kv-d">{{ h.description || '—' }}</span>
            </div>
          </div>

          <div v-else class="wb-body-pane">
            <div class="wb-body-modes">
              <span
                v-for="m in ['none', 'json', 'text', 'urlencoded', 'formdata']"
                :key="m"
                class="wb-mode-item"
                :class="{ active: activeReq.bodyMode === m }"
              >
                <span class="wb-radio" /> {{ m }}
              </span>
            </div>
            <pre class="wb-code">{{ activeReq.bodyRaw || '// This request does not have a body' }}</pre>
          </div>
        </div>

        <!-- Response Bar -->
        <div class="wb-res-bar">
          <div class="wb-res-tabs">
            <button
              type="button"
              class="wb-sub-tab"
              :class="{ active: activeResTab === 'body' }"
              @click="activeResTab = 'body'"
            >
              {{ t.mockup.body }}
            </button>
            <button
              type="button"
              class="wb-sub-tab"
              :class="{ active: activeResTab === 'headers' }"
              @click="activeResTab = 'headers'"
            >
              {{ t.mockup.headers }}
              <span class="wb-pill">{{ activeReq.response.headers.length }}</span>
            </button>
          </div>

          <div class="wb-res-meta">
            <span class="wb-status-ok">{{ activeReq.response.status }} {{ activeReq.response.statusText }}</span>
            <span class="wb-meta-val">{{ liveLatency }} ms</span>
            <span class="wb-meta-val">{{ activeReq.response.size }}</span>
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
        </div>

        <!-- Response Content -->
        <div class="wb-res-pane" :class="{ loading: sending }">
          <pre v-if="activeResTab === 'body'" class="wb-code">{{ responseText }}</pre>
          <div v-else class="wb-kv-grid">
            <div v-for="rh in activeReq.response.headers" :key="rh.key" class="wb-res-hdr-row">
              <span class="wb-kv-k">{{ rh.key }}</span>
              <span class="wb-kv-v">{{ rh.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="wb-hint">{{ t.mockup.hint }}</div>
  </div>
</template>

<style scoped>
.workbench-shell {
  margin-top: 44px;
  border-radius: 14px;
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  box-shadow: var(--shadow-window);
  overflow: hidden;
  text-align: left;
  font-size: 12.5px;
}

.wb-topbar {
  height: 44px;
  padding: 0 12px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.wb-topbar-left,
.wb-topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.wb-brand-logo {
  width: 22px;
  height: 22px;
  border-radius: 5px;
}

.wb-brand-name {
  font-weight: 700;
  font-size: 13.5px;
  color: var(--text-primary);
}

.wb-brand-ver {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 1px 6px;
  border-radius: 999px;
  font-weight: 600;
}

.wb-env-picker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.wb-env-label {
  font-size: 11.5px;
  color: var(--text-muted);
}

.wb-top-select {
  height: 27px;
  background: var(--bg-subtle);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 0 8px;
  font-size: 12px;
}

.wb-top-chip,
.wb-top-btn {
  height: 27px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 11.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.wb-top-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.wb-workspace-body {
  display: flex;
  min-height: 410px;
}

.wb-rail {
  width: 64px;
  flex-shrink: 0;
  background: var(--bg-rail);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 8px 4px;
  gap: 4px;
}

.wb-rail-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 8px 2px;
  border-radius: 7px;
  color: var(--text-muted);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.wb-rail-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.wb-rail-btn.active {
  background: var(--accent-soft);
  color: var(--accent);
}

.wb-rail-ico {
  font-size: 14px;
  line-height: 1;
}

.wb-rail-txt {
  font-size: 10px;
  max-width: 56px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-rail-collapse {
  margin-top: auto;
}

.wb-sidebar {
  width: 235px;
  flex-shrink: 0;
  background: var(--bg-elevated);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
}

.wb-side-head {
  padding: 9px 10px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 6px;
}

.wb-side-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
}

.wb-search {
  flex: 1;
  min-width: 0;
  height: 27px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--bg-subtle);
  color: var(--text-primary);
  font-size: 12px;
}

.wb-plus-btn {
  width: 27px;
  height: 27px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--bg-subtle);
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.wb-side-list {
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.wb-col-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 6px;
  border-radius: 6px;
  font-weight: 600;
  color: var(--text-primary);
  width: 100%;
  text-align: left;
}

.wb-col-row:hover {
  background: var(--bg-subtle);
}

.wb-caret {
  color: var(--text-muted);
  font-size: 11px;
}

.wb-col-name {
  flex: 1;
}

.wb-col-plus {
  color: var(--text-muted);
  font-size: 13px;
}

.wb-col-items {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-left: 10px;
}

.wb-req-row {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 8px;
  border-radius: 6px;
  color: var(--text-secondary);
  width: 100%;
  text-align: left;
}

.wb-req-row:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.wb-req-row.active {
  background: var(--accent-soft);
  color: var(--text-primary);
}

.wb-method-compact {
  font-size: 10px;
  padding: 1px 5px;
  min-width: 38px;
}

.wb-req-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
}

.wb-hist-ok {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--method-get);
  font-weight: 700;
}

.wb-env-vars {
  margin-top: 8px;
  padding: 8px;
  border-radius: 7px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wb-env-var-line {
  display: flex;
  flex-direction: column;
  gap: 1px;
  font-size: 11px;
}

.wb-env-var-line code {
  color: var(--accent);
  font-weight: 600;
}

.wb-env-var-line span {
  color: var(--text-secondary);
  font-family: var(--font-mono);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.wb-tab-bar {
  height: 35px;
  background: var(--bg-rail);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: stretch;
  overflow-x: auto;
}

.wb-tab-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border-right: 1px solid var(--border);
  color: var(--text-secondary);
  cursor: pointer;
  max-width: 210px;
  flex-shrink: 0;
}

.wb-tab-item.active {
  background: var(--bg-surface);
  color: var(--text-primary);
  border-top: 2px solid var(--accent);
}

.wb-tab-title {
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-tab-close {
  color: var(--text-muted);
  font-size: 13px;
  padding: 0 2px;
}

.wb-tab-close:hover {
  color: var(--text-primary);
}

.wb-tab-add {
  width: 34px;
  color: var(--text-muted);
  font-size: 15px;
}

.wb-tab-add:hover {
  color: var(--text-primary);
  background: var(--bg-subtle);
}

.wb-meta-bar {
  padding: 8px 12px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.wb-req-title {
  font-weight: 600;
  font-size: 13.5px;
  color: var(--text-primary);
}

.wb-meta-actions {
  display: flex;
  gap: 6px;
}

.wb-ghost-btn {
  height: 27px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  font-size: 11.5px;
  font-weight: 600;
}

.wb-ghost-btn:hover {
  color: var(--text-primary);
  background: var(--bg-subtle);
}

.wb-save-btn {
  border-color: var(--accent);
  color: var(--accent);
}

.wb-url-bar {
  padding: 10px 12px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 8px;
}

.wb-method-select {
  height: 34px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.wb-url-input {
  flex: 1;
  min-width: 0;
  padding: 4px 10px;
  border-radius: 7px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  font-family: var(--font-mono);
  display: flex;
  flex-direction: column;
}

.wb-url-raw {
  font-size: 12px;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-url-resolved {
  font-size: 10.5px;
  color: var(--text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-send-btn {
  height: 34px;
  padding: 0 18px;
  border-radius: 7px;
  background: var(--accent);
  color: #fff;
  font-size: 12.5px;
  font-weight: 700;
  flex-shrink: 0;
}

.wb-send-btn:hover {
  background: var(--accent-hover);
}

.wb-sub-tabs {
  display: flex;
  gap: 4px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
}

.wb-sub-tab {
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  border-bottom: 2px solid transparent;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.wb-sub-tab.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.wb-pill {
  font-size: 10px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.wb-req-pane {
  padding: 10px 12px;
  border-bottom: 1px solid var(--border);
  min-height: 92px;
}

.wb-kv-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wb-kv-head,
.wb-kv-row {
  display: grid;
  grid-template-columns: 22px 130px 1fr 130px;
  gap: 8px;
  align-items: center;
  padding: 4px 8px;
  border-radius: 5px;
}

.wb-kv-head {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
}

.wb-kv-row {
  background: var(--bg-elevated);
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.wb-chk {
  color: var(--accent);
}

.wb-kv-k {
  color: var(--text-primary);
  font-weight: 600;
}

.wb-kv-v {
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-kv-d {
  color: var(--text-muted);
  font-family: var(--font-sans);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wb-kv-empty {
  padding: 10px 8px;
  color: var(--text-muted);
  font-size: 12px;
}

.wb-auth-pane {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 2px;
}

.wb-auth-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.wb-auth-lbl {
  width: 84px;
  color: var(--text-muted);
  font-size: 12px;
}

.wb-auth-val {
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  color: var(--text-primary);
}

.wb-auth-val.mono {
  font-family: var(--font-mono);
}

.wb-body-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 8px;
  font-size: 11.5px;
  color: var(--text-muted);
}

.wb-mode-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.wb-radio {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--border-strong);
}

.wb-mode-item.active {
  color: var(--text-primary);
  font-weight: 600;
}

.wb-mode-item.active .wb-radio {
  border-color: var(--accent);
  background: var(--accent);
}

.wb-res-bar {
  padding: 0 12px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.wb-res-tabs {
  display: flex;
  gap: 4px;
}

.wb-res-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 0;
}

.wb-status-ok {
  color: var(--method-get);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 12px;
}

.wb-meta-val {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--text-muted);
}

.wb-view-switch {
  display: inline-flex;
  background: var(--bg-subtle);
  border-radius: 5px;
  padding: 2px;
}

.wb-view-btn {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}

.wb-view-btn.active {
  background: var(--bg-surface);
  color: var(--text-primary);
}

.wb-res-pane {
  padding: 12px;
  background: var(--code-bg);
  transition: opacity 0.15s ease;
}

.wb-res-pane.loading {
  opacity: 0.45;
}

.wb-res-hdr-row {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 10px;
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--bg-elevated);
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.wb-code {
  font-size: 12px;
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

@media (max-width: 900px) {
  .wb-rail,
  .wb-sidebar {
    display: none;
  }

  .wb-kv-head,
  .wb-kv-row {
    grid-template-columns: 20px 100px 1fr;
  }

  .wb-kv-head span:nth-child(4),
  .wb-kv-d {
    display: none;
  }
}
</style>
