<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const navigation = [
  { label: '工作台', short: '首页', path: '/', icon: '⌂' },
  { label: '库存总览', short: '库存', path: '/inventory', icon: '库' },
  { label: '交易流水', short: '交易', path: '/trade', icon: '单' },
  { label: '产品管理', short: '产品', path: '/spec', icon: '品' },
  { label: '客户管理', short: '客户', path: '/customer', icon: '客' }
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const pageName = computed(() => {
  return navigation.find(item => isActive(item.path))?.label || 'Golden Inventory'
})
</script>

<template>
  <div class="app-shell">
    <aside class="desktop-sidebar">
      <router-link class="brand" to="/">
        <span class="brand-mark">GI</span>
        <span class="brand-copy">
          <strong>Golden Inventory</strong>
          <small>黄金库存管理</small>
        </span>
      </router-link>

      <nav class="side-nav" aria-label="主导航">
        <router-link
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sidebar-note">
        <span class="status-dot"></span>
        <div>
          <strong>业务工作台</strong>
          <small>库存由交易自动更新</small>
        </div>
      </div>
    </aside>

    <main class="app-main">
      <div class="desktop-topbar">
        <span>{{ pageName }}</span>
        <router-link to="/trade-add" class="topbar-action">＋ 新增交易</router-link>
      </div>
      <router-view />
    </main>

    <nav class="mobile-nav" aria-label="移动端主导航">
      <router-link
        v-for="item in navigation"
        :key="item.path"
        :to="item.path"
        class="mobile-nav-item"
        :class="{ active: isActive(item.path) }"
      >
        <span>{{ item.icon }}</span>
        <small>{{ item.short }}</small>
      </router-link>
    </nav>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html,
body,
#app {
  min-height: 100%;
}

body {
  font-family: Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  background: #f4f1eb;
}

button,
a,
[role='button'] {
  touch-action: manipulation;
}

.app-shell {
  min-height: 100vh;
}

.desktop-sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 20;
  width: 238px;
  display: flex;
  flex-direction: column;
  padding: 24px 18px;
  color: #f8f4ec;
  background: #22262b;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 6px 26px;
  color: inherit;
  text-decoration: none;
}

.brand-mark {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: #fff;
  background: #a87828;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.brand-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 3px;
}

.brand-copy strong {
  font-size: 14px;
  white-space: nowrap;
}

.brand-copy small {
  color: #9fa3a7;
  font-size: 11px;
}

.side-nav {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  color: #b9bdc1;
  border: 1px solid transparent;
  border-radius: 9px;
  font-size: 14px;
  text-decoration: none;
  transition: 0.18s ease;
}

.nav-item:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.055);
}

.nav-item.active {
  color: #f4dfad;
  background: rgba(168, 120, 40, 0.16);
  border-color: rgba(215, 185, 120, 0.22);
}

.nav-icon {
  width: 25px;
  height: 25px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.07);
  font-size: 12px;
  font-weight: 700;
}

.nav-item.active .nav-icon {
  background: #a87828;
  color: #fff;
}

.sidebar-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: auto;
  padding: 14px 12px;
  color: #e5e5e5;
  background: rgba(255, 255, 255, 0.045);
  border-radius: 10px;
}

.sidebar-note div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar-note strong {
  font-size: 12px;
}

.sidebar-note small {
  color: #999fa4;
  font-size: 10px;
  line-height: 1.4;
}

.status-dot {
  width: 7px;
  height: 7px;
  margin-top: 4px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #64a27b;
  box-shadow: 0 0 0 3px rgba(100, 162, 123, 0.14);
}

.app-main {
  min-height: 100vh;
  margin-left: 238px;
}

.desktop-topbar {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  color: #5f5b54;
  background: rgba(255, 253, 249, 0.82);
  border-bottom: 1px solid #e5dfd4;
  backdrop-filter: blur(12px);
  font-size: 13px;
}

.topbar-action {
  padding: 8px 13px;
  color: #fff;
  background: #a87828;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
}

.topbar-action:hover {
  background: #7d571b;
}

.mobile-nav {
  display: none;
}

@media (max-width: 820px) {
  .desktop-sidebar,
  .desktop-topbar {
    display: none;
  }

  .app-main {
    margin-left: 0;
    padding-bottom: calc(66px + env(safe-area-inset-bottom));
  }

  .mobile-nav {
    position: fixed;
    inset: auto 0 0;
    z-index: 50;
    height: calc(64px + env(safe-area-inset-bottom));
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    padding: 6px 8px env(safe-area-inset-bottom);
    background: rgba(255, 253, 249, 0.96);
    border-top: 1px solid #ded7cb;
    backdrop-filter: blur(14px);
  }

  .mobile-nav-item {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 3px;
    color: #77736d;
    border-radius: 8px;
    text-decoration: none;
  }

  .mobile-nav-item > span {
    font-size: 15px;
    font-weight: 700;
  }

  .mobile-nav-item small {
    font-size: 10px;
  }

  .mobile-nav-item.active {
    color: #7d571b;
    background: #f3ead8;
  }
}
</style>
