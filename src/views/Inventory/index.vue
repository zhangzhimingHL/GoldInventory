<template>
  <div class="inventory">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">库存管理</h1>
        <div class="edit-mode-btn" @click="editMode = !editMode">
          {{ editMode ? '完成' : '编辑' }}
        </div>
        <div v-if="editMode" class="add-btn" @click="openAdd">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </div>
      </div>

      <div class="inventory-list">
        <div
          v-for="item in inventory"
          :key="item.summaryId"
          class="inventory-card"
        >
          <div class="inventory-icon">📦</div>
          <div class="inventory-content">
            <div class="inventory-name">{{ item.goldSpec?.productName || '-' }}</div>
            <div class="inventory-meta">
              <span class="meta-item">{{ item.goldSpec?.productType || '-' }}</span>
              <span class="meta-item">纯度 {{ item.goldSpec?.pureGoldRate || '-' }}%</span>
              <span class="meta-item">￥{{ item.goldSpec?.marketPrice?.toFixed(2) || '-' }}/克</span>
            </div>
            <div class="inventory-time" v-if="item.lastTradeTime">
              最后交易：{{ formatTime(item.lastTradeTime) }}
            </div>
          </div>
          <div class="inventory-details">
            <div class="total-weight" :class="{ 'negative': item.totalWeight < 0 }">
              {{ item.totalWeight?.toFixed(2) }} 克
            </div>
            <div class="total-pieces" :class="{ 'negative': item.totalPieces < 0 }">
              {{ item.totalPieces }} 件
            </div>
          </div>
          <div v-if="editMode" class="card-actions">
            <div class="edit-btn" @click="openEdit(item)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </div>
            <div class="delete-btn" @click="showDeleteConfirm(item)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </div>
          </div>
        </div>

        <div v-if="inventory.length === 0 && !loading" class="empty-state">
          <div class="empty-icon">📦</div>
          <p>暂无库存数据</p>
        </div>
      </div>
    </div>

    <!-- 新增库存弹窗 -->
    <div v-if="showAddDialog" class="dialog-overlay" @click="closeAddDialog">
      <div class="dialog" @click.stop>
        <div class="dialog-title">新增库存</div>
        <div class="dialog-content">
          <div class="form-group">
            <label class="form-label">选择物料</label>
            <van-field
              v-model="selectedProductName"
              readonly
              is-link
              placeholder="请选择物料"
              @click="showProductPicker = true"
              class="custom-field"
            />
            <van-popup v-model:show="showProductPicker" position="bottom" :style="{ height: '40%' }">
              <van-picker
                :columns="productColumns"
                @confirm="onProductConfirm"
                @cancel="showProductPicker = false"
              />
            </van-popup>
          </div>
          <div class="form-group">
            <label class="form-label">总重量 (克)</label>
            <van-field
              v-model.number="addForm.totalWeight"
              type="digit"
              placeholder="请输入总重量"
              class="custom-field"
            />
          </div>
          <div class="form-group">
            <label class="form-label">总件数</label>
            <van-field
              v-model.number="addForm.totalPieces"
              type="digit"
              placeholder="请输入总件数"
              class="custom-field"
            />
          </div>
        </div>
        <div class="dialog-actions">
          <button class="btn btn-cancel" @click="closeAddDialog">取消</button>
          <button class="btn btn-primary" @click="saveAdd">保存</button>
        </div>
      </div>
    </div>

    <!-- 编辑库存弹窗 -->
    <div v-if="showEditDialog" class="dialog-overlay" @click="closeEditDialog">
      <div class="dialog" @click.stop>
        <div class="dialog-title">调整库存</div>
        <div class="dialog-content">
          <div class="form-group">
            <label class="form-label">产品名称</label>
            <div class="form-value">{{ editingItem?.goldSpec?.productName || '-' }}</div>
          </div>
          <div class="form-group">
            <label class="form-label">产品类型</label>
            <div class="form-value">{{ editingItem?.goldSpec?.productType || '-' }}</div>
          </div>
          <div class="form-group">
            <label class="form-label">总重量 (克)</label>
            <input
              type="number"
              v-model.number="editForm.totalWeight"
              class="form-input"
              placeholder="请输入总重量"
              step="0.01"
            />
          </div>
          <div class="form-group">
            <label class="form-label">总件数</label>
            <input
              type="number"
              v-model.number="editForm.totalPieces"
              class="form-input"
              placeholder="请输入总件数"
            />
          </div>
        </div>
        <div class="dialog-actions">
          <button class="btn btn-cancel" @click="closeEditDialog">取消</button>
          <button class="btn btn-primary" @click="saveEdit">保存</button>
        </div>
      </div>
    </div>

    <!-- 删除确认弹窗 -->
    <div v-if="showDeleteDialog" class="dialog-overlay" @click="showDeleteDialog = false">
      <div class="dialog" @click.stop>
        <div class="dialog-title">确认删除</div>
        <div class="dialog-content">
          确定要删除「{{ deletingItem?.goldSpec?.productName }}」这条库存记录吗？
        </div>
        <div class="dialog-actions">
          <button class="btn btn-cancel" @click="showDeleteDialog = false">取消</button>
          <button class="btn btn-danger" @click="handleDelete">删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Field, Popup, Picker, showToast } from 'vant'
import { get, post } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const inventory = ref<any[]>([])
const loading = ref(false)
const showAddDialog = ref(false)
const showEditDialog = ref(false)
const showDeleteDialog = ref(false)
const editingItem = ref<any>(null)
const deletingItem = ref<any>(null)
const addForm = ref({
  specId: 0,
  totalWeight: 0,
  totalPieces: 0
})
const editForm = ref({
  summaryId: 0,
  totalWeight: 0,
  totalPieces: 0
})
const editMode = ref(false)

const showProductPicker = ref(false)
const productList = ref<any[]>([])
const selectedProductName = ref('')

const productColumns = computed(() => {
  return productList.value.map(item => ({
    text: item.productName,
    value: item.specId
  }))
})

const loadProductList = () => {
  get(API.SPEC.LIST).then((response: any) => {
    productList.value = response || []
  }).catch(() => {
    console.error('加载物料列表失败')
  })
}

const onProductConfirm = ({ selectedOptions }: any) => {
  const selected = selectedOptions[0]
  selectedProductName.value = selected.text
  addForm.value.specId = selected.value
  showProductPicker.value = false
}

const formatTime = (timeStr: string) => {
  if (!timeStr) return '-'
  const date = new Date(timeStr)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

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

const openAdd = () => {
  addForm.value = {
    specId: 0,
    totalWeight: 0,
    totalPieces: 0
  }
  selectedProductName.value = ''
  showAddDialog.value = true
}

const closeAddDialog = () => {
  showAddDialog.value = false
}

const saveAdd = () => {
  if (!addForm.value.specId) {
    alert('请选择物料')
    return
  }
  post(API.INVENTORY.ADD, addForm.value).then((res: any) => {
    if (res?.code === 1) {
      showToast(res.msg || '该规格已存在库存，已累加')
    } else {
      showToast('新增库存成功')
    }
    loadInventory()
    closeAddDialog()
  }).catch(() => {
    showToast('新增库存失败')
  })
}

const openEdit = (item: any) => {
  editingItem.value = item
  editForm.value = {
    summaryId: item.summaryId,
    totalWeight: item.totalWeight,
    totalPieces: item.totalPieces
  }
  showEditDialog.value = true
}

const closeEditDialog = () => {
  showEditDialog.value = false
  editingItem.value = null
}

const saveEdit = () => {
  post(API.INVENTORY.UPDATE, editForm.value).then(() => {
    showToast('更新库存成功')
    loadInventory()
    closeEditDialog()
  }).catch(() => {
    showToast('更新库存失败')
  })
}

const showDeleteConfirm = (item: any) => {
  deletingItem.value = item
  showDeleteDialog.value = true
}

const handleDelete = () => {
  if (!deletingItem.value) return
  post(API.INVENTORY.DELETE, { summaryId: deletingItem.value.summaryId }).then(() => {
    showToast('删除库存成功')
    loadInventory()
    showDeleteDialog.value = false
  }).catch(() => {
    showToast('删除库存失败')
  })
}

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  loadInventory()
  loadProductList()
})
</script>

<style scoped>
.inventory {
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

.edit-mode-btn {
  padding: 10px 20px;
  background: linear-gradient(135deg, #1989fa, #07c160);
  color: white;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.3);
}

.edit-mode-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
}

.card-actions {
  display: flex;
  gap: 8px;
  margin-left: 12px;
}

.add-btn {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #1989fa, #07c160);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-left: 12px;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.3);
}

.add-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
}

.add-btn svg {
  width: 24px;
  height: 24px;
  color: white;
}

.inventory-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 20px;
}

.inventory-card {
  background: white;
  border-radius: 20px;
  padding: 16px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
  transition: all 0.2s ease;
}

.inventory-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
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
  box-shadow: 0 4px 12px rgba(67, 233, 123, 0.25);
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
  color: #333;
  margin-bottom: 6px;
}

.inventory-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 6px;
}

.meta-item {
  font-size: 12px;
  color: #666;
  background: #f5f5f5;
  padding: 3px 8px;
  border-radius: 6px;
}

.inventory-time {
  font-size: 12px;
  color: #999;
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

.total-weight.negative {
  color: #ff4757;
}

.total-pieces {
  font-size: 13px;
  color: #666;
}

.total-pieces.negative {
  color: #ff4757;
}

.edit-btn {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #1989fa, #07c160);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.3);
}

.edit-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
}

.edit-btn svg {
  width: 20px;
  height: 20px;
  color: white;
}

.delete-btn {
  width: 40px;
  height: 40px;
  background: #ff4757;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(255, 71, 87, 0.3);
}

.delete-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(255, 71, 87, 0.4);
}

.delete-btn svg {
  width: 20px;
  height: 20px;
  color: white;
}

.btn-danger {
  background: #ff4757;
  color: white;
  box-shadow: 0 2px 8px rgba(255, 71, 87, 0.3);
}

.btn-danger:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 71, 87, 0.4);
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
  padding: 20px;
}

.dialog {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 400px;
  padding: 24px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.dialog-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin-bottom: 20px;
}

.dialog-content {
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.form-value {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 12px;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e8e8e8;
  border-radius: 12px;
  font-size: 16px;
  color: #333;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #1989fa;
  box-shadow: 0 0 0 3px rgba(25, 137, 250, 0.1);
}

.custom-field :deep(.van-field) {
  background: #fafafa;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 0 16px;
  transition: all 0.2s ease;
}

.custom-field :deep(.van-field--focus) {
  border-color: #1989fa;
  background: white;
}

.custom-field :deep(.van-field__control) {
  color: #333;
  font-size: 15px;
}

.custom-field :deep(.van-field__control::placeholder) {
  color: #ccc;
}

.custom-field :deep(.van-field__right-icon) {
  color: #999;
}

.custom-field :deep(.van-cell) {
  background: transparent;
  padding: 0;
}

.dialog-actions {
  display: flex;
  gap: 12px;
}

.btn {
  flex: 1;
  padding: 14px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn-cancel {
  background: #f5f5f5;
  color: #666;
}

.btn-cancel:hover {
  background: #e8e8e8;
}

.btn-primary {
  background: linear-gradient(135deg, #1989fa, #07c160);
  color: white;
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.3);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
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
</style>
