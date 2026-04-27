<template>
  <div class="form-page">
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
        <h1 class="page-title">{{ isEdit ? '编辑客户' : '新增客户' }}</h1>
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
          <button class="btn btn-primary" @click="onSubmit">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { post } from '../../utils/request'
import { API } from '../../config/api'

const router = useRouter()
const route = useRoute()
const form = ref({
  customerName: '',
  customerPhone: '',
  customerAddress: ''
})
const isEdit = ref(false)

const goBack = () => {
  router.push('/customer')
}

const onSubmit = () => {
  post(API.CUSTOMER.ADD, form.value).then(() => {
    router.push('/customer')
  }).catch(() => {
    console.error('保存客户失败')
  })
}

const loadCustomer = (id: number) => {
  form.value = {
    customerName: '张三',
    customerPhone: '13800138000',
    customerAddress: '北京市朝阳区'
  }
}

onMounted(() => {
  const id = route.query.id
  if (id) {
    isEdit.value = true
    loadCustomer(Number(id))
  }
})
</script>

<style scoped>
.form-page {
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

.form-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 8px;
}

.form-input,
.form-textarea {
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 14px;
  padding: 14px 16px;
  color: white;
  font-size: 15px;
  outline: none;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.form-input:focus,
.form-textarea:focus {
  border-color: #ffd700;
  background: rgba(255, 255, 255, 0.15);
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
  transition: all 0.3s ease;
}

.btn-cancel {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-cancel:hover {
  background: rgba(255, 255, 255, 0.2);
}

.btn-primary {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  color: #1a1a2e;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
}
</style>
