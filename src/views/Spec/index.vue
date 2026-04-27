<template>
  <div class="spec">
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
        <h1 class="page-title">产品管理</h1>
      </div>

      <div class="search-card">
        <input
          type="text"
          v-model="searchValue"
          placeholder="搜索产品..."
          class="search-input"
        />
      </div>

      <div class="spec-list">
        <div
          v-for="item in filteredSpecs"
          :key="item.specId"
          class="spec-card"
          @click="editSpec(item)"
        >
          <div class="spec-icon">💎</div>
          <div class="spec-content">
            <div class="spec-name">{{ item.productName }}</div>
            <div class="spec-type">{{ item.productType }}</div>
          </div>
          <div class="spec-right">
            <div class="pure-gold">{{ item.pureGoldRate }}%</div>
            <div class="market-price">¥{{ item.marketPrice?.toFixed(2) || '0.00' }}/克</div>
          </div>
          <div class="more-icon" @click.stop="showActionSheet(item)">⋮</div>
        </div>

        <div v-if="specs.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">📦</div>
          <p>暂无产品数据</p>
        </div>
      </div>
    </div>

    <div class="floating-button" @click="goToAddSpec">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <line x1="12" y1="12" x2="12" y2="5"/>
        <line x1="12" y1="12" x2="19" y2="12"/>
        <line x1="12" y1="12" x2="12" y2="19"/>
        <line x1="12" y1="12" x2="5" y2="12"/>
      </svg>
    </div>

    <div v-if="showAction" class="action-sheet-overlay" @click="showAction = false">
      <div class="action-sheet" @click.stop>
        <div class="action-item" @click="handleActionSelect('edit')">
          <span class="action-icon">✏️</span>
          <span>编辑</span>
        </div>
        <div class="action-item delete" @click="handleActionSelect('delete')">
          <span class="action-icon">🗑️</span>
          <span>删除</span>
        </div>
        <div class="action-item cancel" @click="showAction = false">
          <span>取消</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { get, del } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const specs = ref<any[]>([])
const loading = ref(false)
const searchValue = ref('')
const showAction = ref(false)
const currentSpec = ref<any>(null)

const filteredSpecs = computed(() => {
  if (!searchValue.value) return specs.value
  return specs.value.filter(item => 
    item.productName?.toLowerCase().includes(searchValue.value.toLowerCase())
  )
})

const loadSpecs = () => {
  loading.value = true
  get(API.SPEC.LIST).then((response: any) => {
    specs.value = response
  }).catch(() => {
    console.error('加载产品列表失败')
  }).finally(() => {
    loading.value = false
  })
}

const goBack = () => {
  router.push('/')
}

const goToAddSpec = () => {
  router.push('/spec-add')
}

const editSpec = (spec: any) => {
  router.push(`/spec-add?id=${spec.specId}`)
}

const showActionSheet = (spec: any) => {
  currentSpec.value = spec
  showAction.value = true
}

const handleActionSelect = (action: string) => {
  if (action === 'edit') {
    editSpec(currentSpec.value)
  } else if (action === 'delete') {
    deleteSpec(currentSpec.value.specId)
  }
  showAction.value = false
}

const deleteSpec = (id: number) => {
  del(`${API.SPEC.DELETE}/${id}`).then(() => {
    specs.value = specs.value.filter(item => item.specId !== id)
  }).catch(() => {
    console.error('删除产品失败')
  })
}

onMounted(() => {
  loadSpecs()
})
</script>

<style scoped>
.spec {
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

.search-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.search-input {
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 14px;
  padding: 14px 16px;
  color: white;
  font-size: 15px;
  outline: none;
  transition: all 0.3s ease;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.search-input:focus {
  border-color: #ffd700;
  background: rgba(255, 255, 255, 0.15);
}

.spec-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 100px;
}

.spec-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 16px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.spec-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 215, 0, 0.4);
}

.spec-card::before {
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

.spec-card:hover::before {
  opacity: 1;
}

.spec-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 14px;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
  position: relative;
  z-index: 1;
}

.spec-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.spec-name {
  font-size: 16px;
  font-weight: 600;
  color: white;
  margin-bottom: 4px;
}

.spec-type {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.spec-right {
  text-align: right;
  margin-right: 12px;
  position: relative;
  z-index: 1;
}

.pure-gold {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 4px;
}

.market-price {
  font-size: 16px;
  font-weight: 600;
  color: #ffd700;
}

.more-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 20px;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.more-icon:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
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

.floating-button {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 30px rgba(255, 215, 0, 0.4);
  transition: all 0.3s ease;
  z-index: 100;
}

.floating-button:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 40px rgba(255, 215, 0, 0.5);
}

.floating-button svg {
  width: 28px;
  height: 28px;
  color: #1a1a2e;
}

.action-sheet-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.action-sheet {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  width: 100%;
  max-width: 400px;
  overflow: hidden;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.action-item {
  padding: 18px 24px;
  text-align: center;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.action-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.action-item:last-child {
  border-bottom: none;
}

.action-item.delete {
  color: #ff4757;
}

.action-item.cancel {
  background: rgba(255, 255, 255, 0.05);
  font-weight: 600;
}

.action-icon {
  font-size: 20px;
}
</style>
