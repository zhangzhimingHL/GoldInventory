<template>
  <div class="inventory">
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
        <h1 class="page-title">库存管理</h1>
      </div>

      <div class="inventory-list">
        <div
          v-for="item in inventory"
          :key="item.summaryId"
          class="inventory-card"
        >
          <div class="inventory-icon">📦</div>
          <div class="inventory-content">
            <div class="inventory-name">{{ item.productName }}</div>
            <div class="inventory-type">{{ item.productType }}</div>
          </div>
          <div class="inventory-details">
            <div class="total-weight">{{ item.totalWeight }} 克</div>
            <div class="total-pieces">{{ item.totalPieces }} 件</div>
          </div>
        </div>

        <div v-if="inventory.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">📦</div>
          <p>暂无库存数据</p>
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
const inventory = ref<any[]>([])
const loading = ref(false)

const loadInventory = () => {
  loading.value = true
  get(API.INVENTORY.LIST).then((response: any) => {
    inventory.value = response
  }).catch(() => {
    console.error('加载库存列表失败')
  }).finally(() => {
    loading.value = false
  })
}

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  loadInventory()
})
</script>

<style scoped>
.inventory {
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

.inventory-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 20px;
}

.inventory-card {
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

.inventory-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 215, 0, 0.4);
}

.inventory-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 14px;
  box-shadow: 0 4px 15px rgba(67, 233, 123, 0.3);
  position: relative;
  z-index: 1;
}

.inventory-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.inventory-name {
  font-size: 16px;
  font-weight: 600;
  color: white;
  margin-bottom: 4px;
}

.inventory-type {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.inventory-details {
  text-align: right;
  position: relative;
  z-index: 1;
}

.total-weight {
  font-size: 16px;
  font-weight: 600;
  color: #ffd700;
  margin-bottom: 4px;
}

.total-pieces {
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
