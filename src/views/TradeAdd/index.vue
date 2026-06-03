<template>
  <div class="form-page">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">{{ isEdit ? '编辑交易' : '新增交易' }}</h1>
      </div>

      <div class="form-card">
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
          <label class="form-label">业务类型</label>
          <van-field
            v-model="selectedBusinessType"
            readonly
            is-link
            placeholder="请选择业务类型"
            @click="showBusinessPicker = true"
            class="custom-field"
          />
          <van-popup v-model:show="showBusinessPicker" position="bottom" :style="{ height: '40%' }">
            <van-picker
              :columns="businessColumns"
              @confirm="onBusinessConfirm"
              @cancel="showBusinessPicker = false"
            />
          </van-popup>
        </div>

        <div class="form-group">
          <label class="form-label">交易重量 (克)</label>
          <van-field
            v-model.number="form.weightG"
            type="digit"
            placeholder="请输入交易重量"
            class="custom-field"
          />
        </div>

        <div class="form-group">
          <label class="form-label">交易件数</label>
          <van-field
            v-model.number="form.pieceCount"
            type="digit"
            placeholder="请输入交易件数"
            class="custom-field"
          />
        </div>

        <div class="form-group">
          <label class="form-label">进货单价 (元/克)</label>
          <van-field
            v-model.number="form.purchasePrice"
            type="digit"
            placeholder="请输入进货单价"
            class="custom-field"
          />
        </div>

        <div class="form-group">
          <label class="form-label">卖出单价 (元/克)</label>
          <van-field
            v-model.number="form.sellPrice"
            type="digit"
            placeholder="请输入卖出单价"
            class="custom-field"
          />
        </div>

        <div class="form-group">
          <label class="form-label">选择客户</label>
          <van-field
            v-model="selectedCustomerName"
            readonly
            is-link
            placeholder="请选择客户"
            @click="showCustomerPicker = true"
            class="custom-field"
          />
          <van-popup v-model:show="showCustomerPicker" position="bottom" :style="{ height: '40%' }">
            <van-picker
              :columns="customerColumns"
              @confirm="onCustomerConfirm"
              @cancel="showCustomerPicker = false"
            />
          </van-popup>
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
          <button class="btn btn-primary" @click="onSubmit">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Field, Popup, Picker, showToast } from 'vant'
import { post, get } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const route = useRoute()
const isEdit = ref(false)
const form = ref({
  flowId: 0,
  specId: 0,
  businessType: 1,
  weightG: 0,
  pieceCount: 0,
  purchasePrice: 0,
  sellPrice: 0,
  customerId: 0,
  remark: ''
})

const showProductPicker = ref(false)
const showBusinessPicker = ref(false)
const showCustomerPicker = ref(false)
const productList = ref<any[]>([])
const customerList = ref<any[]>([])
const tradeList = ref<any[]>([])
const selectedProductName = ref('')
const selectedBusinessType = ref('')
const selectedCustomerName = ref('')

const businessColumns = [
  { text: '进货', value: 1 },
  { text: '卖出', value: 2 },
  { text: '损耗', value: 3 }
]

const productColumns = computed(() => {
  return productList.value.map(item => ({
    text: item.productName,
    value: item.specId
  }))
})

const customerColumns = computed(() => {
  return customerList.value.map(item => ({
    text: item.customerName,
    value: item.customerId
  }))
})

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

const loadTradeList = () => {
  get(API.TRADE.LIST).then((response: any) => {
    tradeList.value = response || []
  }).catch(() => {
    console.error('加载交易列表失败')
  })
}

const loadAndFillForm = (id: number) => {
  // 先确保产品和客户列表加载完成
  Promise.all([
    get(API.SPEC.LIST),
    get(API.CUSTOMER.LIST),
    get(API.TRADE.LIST)
  ]).then(([products, customers, trades]) => {
    productList.value = products || []
    customerList.value = customers || []
    tradeList.value = trades || []

    const trade = tradeList.value.find((t: any) => t.flowId === id)
    if (trade) {
      // 填充表单数据
      form.value = {
        flowId: trade.flowId,
        specId: trade.specId,
        businessType: trade.businessType,
        weightG: trade.weightG,
        pieceCount: trade.pieceCount,
        purchasePrice: trade.purchasePrice,
        sellPrice: trade.sellPrice,
        customerId: trade.customerId,
        remark: trade.remark
      }

      // 设置选择器显示的名称
      const product = productList.value.find((p: any) => p.specId === trade.specId)
      if (product) {
        selectedProductName.value = product.productName
      }

      const business = businessColumns.find((b: any) => b.value === trade.businessType)
      if (business) {
        selectedBusinessType.value = business.text
      }

      const customer = customerList.value.find((c: any) => c.customerId === trade.customerId)
      if (customer) {
        selectedCustomerName.value = customer.customerName
      }
    }
  }).catch(() => {
    console.error('加载数据失败')
  })
}

const onProductConfirm = ({ selectedOptions }: any) => {
  const selected = selectedOptions[0]
  selectedProductName.value = selected.text
  form.value.specId = selected.value
  
  const product = productList.value.find(p => p.specId === selected.value)
  if (product) {
    form.value.purchasePrice = product.marketPrice || 0
    form.value.sellPrice = product.marketPrice || 0
  }
  
  showProductPicker.value = false
}

const onBusinessConfirm = ({ selectedOptions }: any) => {
  const selected = selectedOptions[0]
  selectedBusinessType.value = selected.text
  form.value.businessType = selected.value
  showBusinessPicker.value = false
}

const onCustomerConfirm = ({ selectedOptions }: any) => {
  const selected = selectedOptions[0]
  selectedCustomerName.value = selected.text
  form.value.customerId = selected.value
  showCustomerPicker.value = false
}

const goBack = () => {
  router.push('/')
}

const onSubmit = () => {
  const api = isEdit.value ? API.TRADE.UPDATE : API.TRADE.ADD
  const message = isEdit.value ? '编辑交易成功' : '新增交易成功'
  post(api, form.value).then(() => {
    showToast(message)
    setTimeout(() => {
      router.push('/')
    }, 1500)
  }).catch(() => {
    showToast('保存交易失败')
  })
}

onMounted(() => {
  const id = route.query.id
  if (id) {
    isEdit.value = true
    loadAndFillForm(Number(id))
  } else {
    loadProductList()
    loadCustomerList()
  }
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
  max-width: 500px;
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
</style>
