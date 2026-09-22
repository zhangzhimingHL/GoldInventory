<template>
  <div class="form-page">
    <div class="content-wrapper">
      <div class="header">
        <div class="back-button" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </div>
        <h1 class="page-title">新增客户</h1>
      </div>

      <div class="form-card">
        <div class="form-group">
          <label class="form-label">客户姓名</label>
          <input
            type="text"
            v-model="form.customerName"
            class="form-input"
            placeholder="请输入客户姓名"
          />
        </div>

        <div class="form-group">
          <label class="form-label">客户手机号</label>
          <input
            type="text"
            v-model="form.customerPhone"
            class="form-input"
            placeholder="请输入客户手机号"
          />
        </div>

        <div class="form-group">
          <label class="form-label">客户地址</label>
          <textarea
            v-model="form.customerAddress"
            class="form-textarea"
            placeholder="请输入客户地址"
            rows="3"
          ></textarea>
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
  customerName: '',
  customerPhone: '',
  customerAddress: ''
})
const submitting = ref(false)

const goBack = () => {
  router.push('/customer')
}

const onSubmit = () => {
  if (!form.value.customerName.trim()) {
    showToast('请输入客户姓名')
    return
  }
  if (!/^1[3-9]\d{9}$/.test(form.value.customerPhone.trim())) {
    showToast('请输入有效的 11 位手机号')
    return
  }

  submitting.value = true
  post(API.CUSTOMER.ADD, form.value).then(() => {
    showToast('新增客户成功')
    setTimeout(() => {
      router.push('/customer')
    }, 1500)
  }).catch((error: unknown) => {
    showToast(getErrorMessage(error, '保存客户失败'))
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

.form-input,
.form-textarea {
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

.form-input::placeholder,
.form-textarea::placeholder {
  color: #ccc;
}

.form-input:focus,
.form-textarea:focus {
  border-color: #1989fa;
  background: white;
}

.form-textarea {
  resize: none;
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
