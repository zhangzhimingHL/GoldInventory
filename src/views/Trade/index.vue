<template>
  <div class="trade">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">交易管理</h1>
        <div class="audit-label">流水只读</div>
      </div>

      <div v-if="isManageMode" class="manage-bar">
        <div class="select-all" @click="toggleSelectAll">
          <div class="checkbox" :class="{ checked: isAllSelected }"></div>
          <span>全选</span>
        </div>
        <div v-if="selectedIds.length > 0" class="delete-selected" @click="showBatchDeleteConfirm">
          删除选中 ({{ selectedIds.length }})
        </div>
      </div>

      <div class="trade-list">
        <div
          v-for="item in trades"
          :key="item.flowId"
          class="trade-card"
          :class="{ 'manage-mode': isManageMode }"
          @click="!isManageMode ? goToDetail(item.flowId) : null"
        >
          <div v-if="isManageMode" class="trade-checkbox" @click.stop="toggleSelect(item.flowId)">
            <div class="checkbox" :class="{ checked: selectedIds.includes(item.flowId) }"></div>
          </div>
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
          <div v-if="isManageMode" class="trade-delete" @click.stop="showDeleteConfirm(item)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </div>
        </div>

        <div v-if="trades.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">📊</div>
          <p>暂无交易记录</p>
        </div>
      </div>
    </div>

    <!-- 删除确认弹窗 -->
    <div v-if="showDeleteDialog" class="dialog-overlay" @click="showDeleteDialog = false">
      <div class="dialog" @click.stop>
        <div class="dialog-title">确认删除</div>
        <div class="dialog-content">确定要删除这条交易记录吗？</div>
        <div class="dialog-actions">
          <button class="btn btn-cancel" @click="showDeleteDialog = false">取消</button>
          <button class="btn btn-confirm" @click="handleDelete">删除</button>
        </div>
      </div>
    </div>

    <!-- 批量删除确认弹窗 -->
    <div v-if="showBatchDeleteDialog" class="dialog-overlay" @click="showBatchDeleteDialog = false">
      <div class="dialog" @click.stop>
        <div class="dialog-title">确认删除</div>
        <div class="dialog-content">确定要删除选中的 {{ selectedIds.length }} 条交易记录吗？</div>
        <div class="dialog-actions">
          <button class="btn btn-cancel" @click="showBatchDeleteDialog = false">取消</button>
          <button class="btn btn-confirm" @click="handleBatchDelete">删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { get, post } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const trades = ref<any[]>([])
const loading = ref(false)
const isManageMode = ref(false)
const selectedIds = ref<number[]>([])
const showDeleteDialog = ref(false)
const showBatchDeleteDialog = ref(false)
const deletingItem = ref<any>(null)

const isAllSelected = computed(() => {
  return trades.value.length > 0 && selectedIds.value.length === trades.value.length
})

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

const goToDetail = (id: number) => {
  router.push({ path: '/trade-detail', query: { id } })
}

const toggleManageMode = () => {
  isManageMode.value = !isManageMode.value
  if (!isManageMode.value) {
    selectedIds.value = []
  }
}

const toggleSelect = (id: number) => {
  const index = selectedIds.value.indexOf(id)
  if (index > -1) {
    selectedIds.value.splice(index, 1)
  } else {
    selectedIds.value.push(id)
  }
}

const toggleSelectAll = () => {
  if (isAllSelected.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = trades.value.map((item: any) => item.flowId)
  }
}

const showDeleteConfirm = (item: any) => {
  deletingItem.value = item
  showDeleteDialog.value = true
}

const showBatchDeleteConfirm = () => {
  showBatchDeleteDialog.value = true
}

const handleDelete = () => {
  if (!deletingItem.value) return

  post(`${API.TRADE.DELETE}`, { flowId: deletingItem.value.flowId })
    .then(() => {
      // 删除成功，重新加载列表
      loadTrades()
      showDeleteDialog.value = false
    })
    .catch(() => {
      console.error('删除失败')
    })
}

const handleBatchDelete = () => {
  if (selectedIds.value.length === 0) return

  // 逐个删除，或者后端支持批量删除
  const deletePromises = selectedIds.value.map((id: number) => 
    post(`${API.TRADE.DELETE}`, { flowId: id })
  )

  Promise.all(deletePromises)
    .then(() => {
      loadTrades()
      selectedIds.value = []
      showBatchDeleteDialog.value = false
    })
    .catch(() => {
      console.error('批量删除失败')
    })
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
    case 1: return '＋'
    case 2: return '−'
    case 3: return '!'
    default: return '·'
  }
}

onMounted(() => {
  loadTrades()
})
</script>

<style scoped>
.trade {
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
  flex: 1;
}

.manage-btn {
  padding: 10px 20px;
  background: linear-gradient(135deg, #1989fa, #07c160);
  color: white;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.3);
}

.audit-label {
  padding: 8px 12px;
  color: #888;
  background: #fff;
  border-radius: 10px;
  font-size: 13px;
}

.manage-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
}

.manage-bar {
  background: white;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.select-all {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: #333;
  cursor: pointer;
}

.delete-selected {
  padding: 8px 16px;
  background: #ff4757;
  color: white;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.delete-selected:hover {
  background: #ff6b6b;
}

.checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid #d9d9d9;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.checkbox.checked {
  background: linear-gradient(135deg, #1989fa, #07c160);
  border-color: transparent;
}

.checkbox.checked::after {
  content: '';
  width: 10px;
  height: 5px;
  border-left: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(-45deg);
  margin-top: -2px;
}

.trade-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 20px;
}

.trade-card {
  background: white;
  border-radius: 20px;
  padding: 16px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
  transition: all 0.2s ease;
  cursor: pointer;
}

.trade-card.manage-mode {
  cursor: default;
}

.trade-checkbox {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 8px;
  cursor: pointer;
}

.trade-delete {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ff4757;
  border-radius: 10px;
  transition: all 0.2s ease;
  margin-left: 8px;
}

.trade-delete:hover {
  background: #fff1f0;
}

.trade-delete svg {
  width: 20px;
  height: 20px;
  stroke-width: 2;
}


.trade-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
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
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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
  color: #333;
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
  background: #95de64;
  color: white;
}

.type-out {
  background: #40a9ff;
  color: white;
}

.type-loss {
  background: #ff4d4f;
  color: white;
}

.trade-time {
  font-size: 12px;
  color: #999;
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
  color: #666;
}

.empty-state {
  background: white;
  border-radius: 20px;
  padding: 60px 20px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state p {
  color: #666;
  font-size: 15px;
  margin: 0;
}

.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
}

.dialog {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 320px;
  overflow: hidden;
}

.dialog-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  padding: 24px 24px 12px;
  text-align: center;
}

.dialog-content {
  font-size: 15px;
  color: #666;
  padding: 0 24px 24px;
  text-align: center;
}

.dialog-actions {
  display: flex;
  border-top: 1px solid #f0f0f0;
}

.btn {
  flex: 1;
  padding: 16px;
  font-size: 16px;
  border: none;
  background: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-cancel {
  color: #666;
  border-right: 1px solid #f0f0f0;
}

.btn-cancel:hover {
  background: #f5f5f5;
}

.btn-confirm {
  color: #ff4757;
  font-weight: 600;
}

.btn-confirm:hover {
  background: #fff1f0;
}
</style>
