<template>
  <div class="home">
    <div class="content-wrapper">
      <div class="header">
        <div class="welcome-card">
          <div class="avatar">GI</div>
          <div class="welcome-text">
            <p class="eyebrow">GOLDEN INVENTORY</p>
            <h1>库存与交易工作台</h1>
            <p class="date">{{ currentDate }}</p>
          </div>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card" @click="goToInventory">
          <div class="stat-icon-wrapper inventory-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20 7h-3V3H7v4H4v14h16V7zm-9-4h6v4h-6V3zM6 9h12v12H6V9z"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ inventoryCount }}</p>
            <p class="stat-label">库存种类</p>
          </div>
          <div class="stat-arrow">→</div>
        </div>

        <div class="stat-card" @click="goToSpec">
          <div class="stat-icon-wrapper spec-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ specCount }}</p>
            <p class="stat-label">产品数量</p>
          </div>
          <div class="stat-arrow">→</div>
        </div>

        <div class="stat-card" @click="goToTrade">
          <div class="stat-icon-wrapper history-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-value">{{ tradeCount }}</p>
            <p class="stat-label">交易流水</p>
          </div>
          <div class="stat-arrow">→</div>
        </div>
      </div>

      <div class="menu-section">
        <h2 class="section-title">快捷操作</h2>
        <div class="menu-grid">
          <div class="menu-item" @click="goToTradeAdd">
            <div class="menu-icon-wrapper trade-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            </div>
            <span>新增交易</span>
          </div>

          <div class="menu-item" @click="goToSpecAdd">
            <div class="menu-icon-wrapper add-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="12" x2="12" y2="5"/>
                <line x1="12" y1="12" x2="19" y2="12"/>
                <line x1="12" y1="12" x2="12" y2="19"/>
                <line x1="12" y1="12" x2="5" y2="12"/>
              </svg>
            </div>
            <span>新增产品</span>
          </div>

          <div class="menu-item" @click="goToCustomer">
            <div class="menu-icon-wrapper customer-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <span>客户管理</span>
          </div>

          <div class="menu-item" @click="goToTrade">
            <div class="menu-icon-wrapper history-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
            <span>交易记录</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { get } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const inventoryCount = ref(0)
const specCount = ref(0)
const tradeCount = ref(0)

const currentDate = computed(() => {
  const date = new Date()
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
})

const loadStats = () => {
  Promise.all([
    get(API.INVENTORY.LIST),
    get(API.SPEC.LIST),
    get(API.TRADE.LIST)
  ]).then(([inventory, specs, trades]: any[]) => {
    inventoryCount.value = inventory.length
    specCount.value = specs.length
    tradeCount.value = trades.length
  }).catch(() => {
    console.error('加载统计数据失败')
  })
}

const goToInventory = () => {
  router.push('/inventory')
}

const goToSpec = () => {
  router.push('/spec')
}

const goToTradeAdd = () => {
  router.push('/trade-add')
}

const goToSpecAdd = () => {
  router.push('/spec-add')
}

const goToCustomer = () => {
  router.push('/customer')
}

const goToTrade = () => {
  router.push('/trade')
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: #f5f5f5;
  position: relative;
}

.content-wrapper {
  position: relative;
  z-index: 1;
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.header {
  margin-bottom: 30px;
}

.welcome-card {
  background: #22262b;
  border-radius: 20px;
  padding: 24px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: #b78838;
  color: white;
  margin-right: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.08em;
  box-shadow: none;
}

.welcome-text h1 {
  font-size: 24px;
  color: #fff;
  margin: 0 0 4px 0;
  font-weight: 600;
}

.eyebrow {
  margin: 0 0 7px;
  color: #d7b978;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.date {
  font-size: 14px;
  color: #b9bcc0;
  margin: 0;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.stat-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  position: relative;
  z-index: 1;
}

.inventory-icon {
  background: #f3ead8;
  color: #7d571b;
}

.spec-icon {
  background: #f3ead8;
  color: #7d571b;
}

.stat-icon-wrapper svg {
  width: 24px;
  height: 24px;
}

.stat-info {
  flex: 1;
  position: relative;
  z-index: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin: 0;
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: #666;
  margin: 4px 0 0 0;
}

.stat-arrow {
  font-size: 20px;
  color: #ccc;
  position: relative;
  z-index: 1;
  transition: transform 0.2s ease;
}

.stat-card:hover .stat-arrow {
  transform: translateX(5px);
  color: #1989fa;
}

.menu-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 18px;
  color: #333;
  margin: 0 0 16px 0;
  font-weight: 600;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.menu-item {
  background: white;
  border-radius: 16px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
}

.menu-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.menu-icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  position: relative;
  z-index: 1;
  transition: transform 0.2s ease;
}

.menu-item:hover .menu-icon-wrapper {
  transform: scale(1.1);
}

.trade-icon {
  background: #f3ead8;
  color: #7d571b;
}

.add-icon {
  background: #ece8df;
  color: #4f5358;
}

.customer-icon {
  background: #ece8df;
  color: #4f5358;
}

.history-icon {
  background: #ece8df;
  color: #4f5358;
}

.menu-icon-wrapper svg {
  width: 28px;
  height: 28px;
}

.menu-item span {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .stats-section {
    grid-template-columns: 1fr;
  }
  
  .menu-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
