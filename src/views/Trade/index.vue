<template>
  <div class="trade">
    <div class="background-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
    </div>
    
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">交易管理</h1>
      </div>

      <div class="trade-list">
        <div
          v-for="item in trades"
          :key="item.flowId"
          class="trade-card"
        >
          <div class="trade-icon" :class="getIconClass(item.businessType)">
            {{ getIconEmoji(item.businessType) }}
          </div>
          <div class="trade-content">
            <div class="trade-name">{{ item.productName }}</div>
            <div class="trade-type">
              <span class="type-tag" :class="getTypeClass(item.businessType)">
                {{ getTypeText(item.businessType) }}
              </span>
              <span class="trade-time">{{ item.businessTime }}</span>
            </div>
          </div>
          <div class="trade-amount">
            <div class="total-amount">￥{{ item.totalAmount?.toFixed(2) || '0.00' }}</div>
            <div class="trade-weight">{{ item.weightG }} 克</div>
          </div>
        </div>

        <div v-if="trades.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">📊</div>
          <p>暂无交易记录</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { get } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const trades = ref<any[]>([])
const loading = ref(false)

const loadTrades = () => {
  loading.value = true
  get(API.TRADE.LIST).then((response: any) => {
    trades.value = response
  }).catch(() => {
    console.error('加载交易列表失败')
  }).finally(() => {
    loading.value = false
  })
}

const goBack = () => {
  router.push('/')
}

const getTypeText = (type: number) => {
  switch (type) {
    case 1: return '进货'
    case 2: return '卖出'
    case 3: return '损耗'
    default: return '其他'
  }
}

const getTypeClass = (type: number) => {
  switch (type) {
    case 1: return 'type-in'
    case 2: return 'type-out'
    case 3: return 'type-loss'
    default: return ''
  }
}

const getIconClass = (type: number) => {
  switch (type) {
    case 1: return 'icon-in'
    case 2: return 'icon-out'
    case 3: return 'icon-loss'
    default: return ''
  }
}

const getIconEmoji = (type: number) => {
  switch (type) {
    case 1: return '📥'
    case 2: return '📤'
    case 3: return '⚠️'
    default: return '📋'
  }
}

onMounted(() => {
  loadTrades()
})
</script>

<style scoped>
.trade {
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
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.back-button {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-right: 12px;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}

.back-button svg {
  width: 24px;
  height: 24px;
  color: white;
}

.page-title {
  font-size: 24px;
  font-weight: bold;
  color: white;
  margin: 0;
}

.trade-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 20px;
}

.trade-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 16px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.trade-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 215, 0, 0.4);
}

.trade-icon {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 14px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
}

.icon-in {
  background: linear-gradient(135deg, #52c41a, #95de64);
}

.icon-out {
  background: linear-gradient(135deg, #1890ff, #40a9ff);
}

.icon-loss {
  background: linear-gradient(135deg, #f5222d, #ff4d4f);
}

.trade-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.trade-name {
  font-size: 16px;
  font-weight: 600;
  color: white;
  margin-bottom: 4px;
}

.trade-type {
  display: flex;
  align-items: center;
  gap: 10px;
}

.type-tag {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  color: white;
  font-weight: 500;
}

.type-in {
  background: rgba(82, 196, 26, 0.3);
  color: #95de64;
}

.type-out {
  background: rgba(24, 144, 255, 0.3);
  color: #40a9ff;
}

.type-loss {
  background: rgba(245, 34, 45, 0.3);
  color: #ff4d4f;
}

.trade-time {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.trade-amount {
  text-align: right;
  position: relative;
  z-index: 1;
}

.total-amount {
  font-size: 18px;
  font-weight: bold;
  color: #ffd700;
  margin-bottom: 4px;
}

.trade-weight {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.empty-state {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 60px 20px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 15px;
  margin: 0;
}
</style>
