<template>
  <div class="form-page">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">新增产品</h1>
      </div>

      <div class="form-card">
        <div class="form-group">
          <label class="form-label">产品名称</label>
          <input
            type="text"
            v-model="form.productName"
            class="form-input"
            placeholder="请输入产品名称"
          />
        </div>

        <div class="form-group">
          <label class="form-label">产品类型</label>
          <input
            type="text"
            v-model="form.productType"
            class="form-input"
            placeholder="请输入产品类型"
          />
        </div>

        <div class="form-group">
          <label class="form-label">黄金纯度 (%)</label>
          <input
            type="number"
            v-model.number="form.pureGoldRate"
            class="form-input"
            placeholder="请输入黄金纯度"
          />
        </div>

        <div class="form-group">
          <label class="form-label">市场单价 (元/克)</label>
          <input
            type="number"
            v-model.number="form.marketPrice"
            class="form-input"
            placeholder="请输入市场单价"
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { post, getErrorMessage } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const form = ref({
  productName: '',
  productType: '',
  pureGoldRate: 0,
  marketPrice: 0
})
const submitting = ref(false)

const goBack = () => {
  router.push('/spec')
}

const onSubmit = () => {
  if (!form.value.productName.trim()) {
    showToast('请输入产品名称')
    return
  }
  if (!form.value.productType.trim()) {
    showToast('请输入产品类型')
    return
  }
  if (form.value.pureGoldRate <= 0 || form.value.pureGoldRate > 100) {
    showToast('黄金纯度必须在 0 到 100 之间')
    return
  }
  if (form.value.marketPrice <= 0) {
    showToast('市场单价必须大于 0')
    return
  }

  submitting.value = true
  post(API.SPEC.ADD, form.value).then(() => {
    showToast('新增产品成功')
    setTimeout(() => {
      router.push('/spec')
    }, 1500)
  }).catch((error: unknown) => {
    showToast(getErrorMessage(error, '保存产品失败'))
  }).finally(() => {
    submitting.value = false
  })
}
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

.form-card {
  background: white;
  border-radius: 20px;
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

.form-input {
  width: 100%;
  background: #fafafa;
  border: 1px solid #e8e8e8;
  border-radius: 14px;
  padding: 14px 16px;
  color: #333;
  font-size: 15px;
  outline: none;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.form-input::placeholder {
  color: #ccc;
}

.form-input:focus {
  border-color: #1989fa;
  background: white;
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

.btn {
  flex: 1;
  padding: 16px 24px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn-cancel {
  background: #f5f5f5;
  color: #666;
  border: 1px solid #e8e8e8;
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
  box-shadow: 0 6px 20px rgba(25, 137, 250, 0.35);
}

.btn-primary:disabled {
  cursor: not-allowed;
  opacity: 0.65;
  transform: none;
}
</style>
