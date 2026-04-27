<template>
  <div class="home">
    <div class="background-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>
    
    <div class="content-wrapper">
      <div class="header">
        <div class="welcome-card">
          <div class="avatar">
          </div>
          <div class="welcome-text">
            <h1>👋 欢迎回来</h1>
            <p class="operator-name">{{ operatorName }}</p>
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
const operatorName = ref('管理员')
const inventoryCount = ref(0)
const specCount = ref(0)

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
    get(API.SPEC.LIST)
  ]).then(([inventory, specs]: any[]) => {
    inventoryCount.value = inventory.length
    specCount.value = specs.length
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
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
  overflow-x: hidden;
}

.background-decoration {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: float 8s ease-in-out infinite;
}

.circle-1 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  top: -100px;
  right: -100px;
  animation-delay: 0s;
}

.circle-2 {
  width: 250px;
  height: 250px;
  background: linear-gradient(135deg, #f093fb, #f5576c);
  bottom: -50px;
  left: -50px;
  animation-delay: -3s;
}

.circle-3 {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  top: 50%;
  left: 50%;
  animation-delay: -6s;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(30px, -30px) scale(1.1);
  }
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
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 20px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  margin-right: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
}

.avatar::before {
  content: '👑';
}

.welcome-text h1 {
  font-size: 18px;
  color: white;
  margin: 0 0 4px 0;
  font-weight: 600;
}

.operator-name {
  font-size: 24px;
  color: #ffd700;
  margin: 0 0 4px 0;
  font-weight: bold;
}

.date {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 255, 255, 0.4);
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  position: relative;
  z-index: 1;
}

.inventory-icon {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.spec-icon {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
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
  color: white;
  margin: 0;
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin: 4px 0 0 0;
}

.stat-arrow {
  font-size: 20px;
  color: rgba(255, 255, 255, 0.5);
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.stat-card:hover .stat-arrow {
  transform: translateX(5px);
  color: #ffd700;
}

.menu-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 18px;
  color: white;
  margin: 0 0 16px 0;
  font-weight: 600;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.menu-item {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 24px 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.menu-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 255, 255, 0.4);
}

.menu-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.menu-item:hover::before {
  opacity: 1;
}

.menu-icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.menu-item:hover .menu-icon-wrapper {
  transform: scale(1.1);
}

.trade-icon {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  color: #1a1a2e;
}

.add-icon {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: white;
}

.customer-icon {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
}

.history-icon {
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  color: white;
}

.menu-icon-wrapper svg {
  width: 28px;
  height: 28px;
}

.menu-item span {
  font-size: 14px;
  color: white;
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
