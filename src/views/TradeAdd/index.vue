<template>
  <div class="form-page">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">新增交易</h1>
      </div>

      <div class="form-card">
        <div class="form-group">
          <label class="form-label">选择物料</label>
          <select v-model.number="form.specId" class="form-select" @change="onProductChange">
            <option :value="0" disabled>请选择物料</option>
            <option v-for="product in productList" :key="product.specId" :value="product.specId">
              {{ product.productName }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">业务类型</label>
          <div class="business-segments" role="group" aria-label="业务类型">
            <button
              v-for="item in businessColumns"
              :key="item.value"
              type="button"
              class="segment-button"
              :class="{ active: form.businessType === item.value }"
              @click="setBusinessType(item.value)"
            >
              {{ item.text }}
            </button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">交易重量 (克)</label>
          <van-field
            v-model.number="form.weightG"
            type="number"
            placeholder="请输入交易重量"
            class="custom-field"
          />
        </div>

        <div v-if="form.businessType !== 3" class="form-group">
          <label class="form-label">交易件数</label>
          <van-field
            v-model.number="form.pieceCount"
            type="digit"
            placeholder="请输入交易件数"
            class="custom-field"
          />
        </div>

        <div v-if="form.businessType !== 3" class="form-group">
          <label class="form-label">{{ form.businessType === 1 ? '进货单价' : '成本单价' }} (元/克)</label>
          <van-field
            v-model.number="form.purchasePrice"
            type="number"
            :placeholder="form.businessType === 1 ? '请输入进货单价' : '请输入本批商品成本单价'"
            class="custom-field"
          />
        </div>

        <div v-if="form.businessType === 2" class="form-group">
          <label class="form-label">卖出单价 (元/克)</label>
          <van-field
            v-model.number="form.sellPrice"
            type="number"
            placeholder="请输入卖出单价"
            class="custom-field"
          />
        </div>

        <div v-if="form.businessType === 2" class="form-group">
          <label class="form-label">选择客户</label>
          <select v-model.number="form.customerId" class="form-select">
            <option :value="0" disabled>请选择客户</option>
            <option v-for="customer in customerList" :key="customer.customerId" :value="customer.customerId">
              {{ customer.customerName }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">备注</label>
          <van-field
            v-model="form.remark"
            type="textarea"
            placeholder="请输入备注"
            rows="3"
            autosize
            class="custom-field"
          />
        </div>

        <div class="button-group">
          <button class="btn btn-cancel" @click="goBack">取消</button>
          <button class="btn btn-primary" :disabled="submitting" @click="onSubmit">
            {{ submitting ? '提交中...' : '保存' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { post, get, getErrorMessage } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const form = ref({
  specId: 0,
  businessType: 1,
  weightG: 0,
  pieceCount: 0,
  purchasePrice: 0,
  sellPrice: 0,
  customerId: 0,
  remark: ''
})

const productList = ref<any[]>([])
const customerList = ref<any[]>([])
const submitting = ref(false)

const businessColumns = [
  { text: '进货', value: 1 },
  { text: '卖出', value: 2 },
  { text: '损耗', value: 3 }
]

const loadProductList = () => {
  get<any[]>(API.SPEC.LIST).then((response) => {
    productList.value = response || []
  }).catch(() => {
    console.error('加载物料列表失败')
  })
}

const loadCustomerList = () => {
  get<any[]>(API.CUSTOMER.LIST).then((data) => {
    customerList.value = data
  }).catch(() => {
    console.error('加载客户列表失败')
  })
}

const onProductChange = () => {
  const product = productList.value.find(p => p.specId === form.value.specId)
  if (product) {
    form.value.purchasePrice = product.marketPrice || 0
    form.value.sellPrice = product.marketPrice || 0
  }
}

const setBusinessType = (businessType: number) => {
  form.value.businessType = businessType
  if (businessType === 3) {
    form.value.pieceCount = 0
    form.value.purchasePrice = 0
    form.value.sellPrice = 0
    form.value.customerId = 0
  } else if (businessType === 1) {
    form.value.sellPrice = 0
    form.value.customerId = 0
  }
}

const goBack = () => {
  router.push('/trade')
}

const onSubmit = () => {
  if (!form.value.specId) {
    showToast('请选择物料')
    return
  }
  if (form.value.weightG <= 0) {
    showToast('交易重量必须大于 0')
    return
  }
  if (form.value.businessType !== 3 && form.value.pieceCount <= 0) {
    showToast('交易件数必须大于 0')
    return
  }
  if (form.value.businessType !== 3 && form.value.purchasePrice <= 0) {
    showToast(form.value.businessType === 1 ? '进货单价必须大于 0' : '成本单价必须大于 0')
    return
  }
  if (form.value.businessType === 2 && form.value.sellPrice <= 0) {
    showToast('卖出单价必须大于 0')
    return
  }
  if (form.value.businessType === 2 && !form.value.customerId) {
    showToast('卖出交易必须选择客户')
    return
  }

  const payload = {
    specId: form.value.specId,
    businessType: form.value.businessType,
    weightG: form.value.weightG,
    pieceCount: form.value.businessType === 3 ? 0 : form.value.pieceCount,
    purchasePrice: form.value.businessType === 3 ? 0 : form.value.purchasePrice,
    sellPrice: form.value.businessType === 2 ? form.value.sellPrice : 0,
    customerId: form.value.businessType === 2 ? form.value.customerId : null,
    remark: form.value.remark
  }

  submitting.value = true
  post(API.TRADE.ADD, payload).then(() => {
    showToast('新增交易成功')
    setTimeout(() => {
      router.push('/trade')
    }, 1500)
  }).catch((error: unknown) => {
    showToast(getErrorMessage(error, '保存交易失败'))
  }).finally(() => {
    submitting.value = false
  })
}

onMounted(() => {
  loadProductList()
  loadCustomerList()
})
</script>

<style scoped>
.form-page {
  min-height: 100vh;
  background: #f5f5f5;
  position: relative;
}

.content-wrapper {
  position: relative;
  z-index: 1;
  padding: 20px;
  max-width: 720px;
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
  border-radius: 12px;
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
  font-weight: 600;
  color: #333;
  margin: 0;
}

.form-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
  font-weight: 500;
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

.custom-field :deep(textarea.van-field__control) {
  min-height: 80px;
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

.btn {
  flex: 1;
  padding: 14px 24px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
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
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.25);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(25, 137, 250, 0.35);
}

.form-select {
  width: 100%;
  min-height: 48px;
  padding: 0 42px 0 14px;
  color: #333;
  background: #f8f5ef;
  border: 1px solid #e5dfd4;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  cursor: pointer;
}

.form-select:focus {
  border-color: #b99a62;
  box-shadow: 0 0 0 3px rgba(168, 120, 40, 0.1);
}

.business-segments {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 5px;
  background: #efebe3;
  border: 1px solid #e5dfd4;
  border-radius: 11px;
}

.segment-button {
  min-height: 40px;
  color: #6f6b65;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.18s ease;
}

.segment-button:hover {
  color: #7d571b;
  background: rgba(255, 253, 249, 0.75);
}

.segment-button.active {
  color: #fff;
  background: #a87828;
  border-color: #936820;
  box-shadow: 0 2px 5px rgba(92, 63, 17, 0.18);
}

.btn-primary:disabled {
  cursor: not-allowed;
  opacity: 0.65;
  transform: none;
}
</style>
