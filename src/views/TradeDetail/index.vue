<template>
  <div class="trade-detail">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">交易详情</h1>
      </div>

      <div v-if="loading" class="loading-state">
        <div class="loading-icon">⏳</div>
        <p>加载中...</p>
      </div>

      <div v-else-if="enrichedDetail" class="detail-card">
        <div class="detail-header">
          <div class="detail-icon" :class="getIconClass(enrichedDetail.businessType)">
            {{ getIconEmoji(enrichedDetail.businessType) }}
          </div>
          <div class="detail-header-info">
            <div class="detail-name">{{ enrichedDetail.productName }}</div>
            <div class="detail-type-tag" :class="getTypeClass(enrichedDetail.businessType)">
              {{ getTypeText(enrichedDetail.businessType) }}
            </div>
          </div>
          <div class="detail-amount-large">￥{{ enrichedDetail.totalAmount?.toFixed(2) || '0.00' }}</div>
        </div>

        <div class="detail-body">
          <div class="detail-item">
            <span class="detail-label">产品类型</span>
            <span class="detail-value">{{ enrichedDetail.productType || '-' }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">客户姓名</span>
            <span class="detail-value">{{ enrichedDetail.customerName || '-' }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">重量</span>
            <span class="detail-value">{{ enrichedDetail.weightG }} 克</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">黄金纯度</span>
            <span class="detail-value">{{ enrichedDetail.pureGoldRate ? enrichedDetail.pureGoldRate + '%' : '-' }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">进货单价</span>
            <span class="detail-value">￥{{ enrichedDetail.purchasePrice ? enrichedDetail.purchasePrice.toFixed(2) : '-' }} / 克</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">卖出单价</span>
            <span class="detail-value">￥{{ enrichedDetail.sellPrice ? enrichedDetail.sellPrice.toFixed(2) : '-' }} / 克</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">交易时间</span>
            <span class="detail-value">{{ enrichedDetail.businessTime || '-' }}</span>
          </div>
          <div v-if="enrichedDetail.remark" class="detail-item">
            <span class="detail-label">备注</span>
            <span class="detail-value">{{ enrichedDetail.remark }}</span>
          </div>
        </div>
        <div class="detail-footer">
          <button class="btn btn-edit" @click="goToEdit">修改</button>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-icon">📄</div>
        <p>暂无数据</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { get } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const route = useRoute()
const detail = ref<any>(null)
const productList = ref<any[]>([])
const customerList = ref<any[]>([])
const loading = ref(false)

const enrichedDetail = computed(() => {
  if (!detail.value) return null

  const result = { ...detail.value }

  // 查找产品信息
  const product = productList.value.find((p: any) => p.specId === detail.value.specId)
  if (product) {
    result.productType = product.productType
    result.pureGoldRate = product.pureGoldRate
  }

  // 查找客户信息
  const customer = customerList.value.find((c: any) => c.customerId === detail.value.customerId)
  if (customer) {
    result.customerName = customer.customerName
  }

  return result
})

const loadDetail = () => {
  const id = route.query.id
  if (!id) return

  loading.value = true
  // 先尝试获取单个交易详情，如果没有单独接口，就从列表中查找
  get(API.TRADE.LIST).then((response: any) => {
    const found = response.find((item: any) => item.flowId === Number(id))
    detail.value = found || null
  }).catch(() => {
    console.error('加载详情失败')
  }).finally(() => {
    loading.value = false
  })
}

const loadProductList = () => {
  get(API.SPEC.LIST).then((response: any) => {
    productList.value = response || []
  }).catch(() => {
    console.error('加载物料列表失败')
  })
}

const loadCustomerList = () => {
  get(API.CUSTOMER.LIST).then((data: any[]) => {
    customerList.value = data
  }).catch(() => {
    console.error('加载客户列表失败')
  })
}

const goBack = () => {
  router.push('/trade')
}

const goToEdit = () => {
  router.push({ path: '/trade-add', query: { id: route.query.id } })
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
  loadProductList()
  loadCustomerList()
  loadDetail()
})
</script>

<style scoped>
.trade-detail {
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
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.back-button {
  width: 44px;
  height: 44px;
  background: white;
  border: 1px solid #e8e8e8;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-right: 12px;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.back-button:hover {
  background: #fafafa;
  transform: scale(1.05);
}

.back-button svg {
  width: 24px;
  height: 24px;
  color: #333;
}

.page-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.loading-state,
.empty-state {
  background: white;
  border-radius: 20px;
  padding: 60px 20px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.loading-icon,
.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.loading-state p,
.empty-state p {
  color: #666;
  font-size: 15px;
  margin: 0;
}

.detail-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.detail-header {
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.detail-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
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

.detail-header-info {
  flex: 1;
}

.detail-name {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.detail-type-tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.type-in {
  background: #95de64;
  color: #52c41a;
}

.type-out {
  background: #40a9ff;
  color: #1890ff;
}

.type-loss {
  background: #ff4d4f;
  color: #f5222d;
}

.detail-amount-large {
  font-size: 28px;
  font-weight: bold;
  color: #ffd700;
}

.detail-body {
  padding: 24px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f8f8f8;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 15px;
  color: #666;
  font-weight: 500;
}

.detail-value {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.detail-footer {
  padding: 24px;
  border-top: 1px solid #f0f0f0;
}

.btn {
  width: 100%;
  padding: 14px 24px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn-edit {
  background: linear-gradient(135deg, #1989fa, #07c160);
  color: white;
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.25);
}

.btn-edit:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(25, 137, 250, 0.35);
}
</style>
