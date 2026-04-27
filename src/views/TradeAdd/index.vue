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
        <h1 class="page-title">新增交易</h1>
      </div>

      <div class="form-card">
        <div class="form-group">
          <label class="form-label">产品ID</label>
          <input
            type="number"
            v-model.number="form.specId"
            class="form-input"
            placeholder="请输入产品ID"
          />
        </div>

        <div class="form-group">
          <label class="form-label">业务类型 (1=进货 2=卖出 3=损耗)</label>
          <input
            type="number"
            v-model.number="form.businessType"
            class="form-input"
            placeholder="请输入业务类型"
          />
        </div>

        <div class="form-group">
          <label class="form-label">交易重量 (克)</label>
          <input
            type="number"
            v-model.number="form.weightG"
            class="form-input"
            placeholder="请输入交易重量"
          />
        </div>

        <div class="form-group">
          <label class="form-label">交易件数</label>
          <input
            type="number"
            v-model.number="form.pieceCount"
            class="form-input"
            placeholder="请输入交易件数"
          />
        </div>

        <div class="form-group">
          <label class="form-label">进货单价 (元/克)</label>
          <input
            type="number"
            v-model.number="form.purchasePrice"
            class="form-input"
            placeholder="请输入进货单价"
          />
        </div>

        <div class="form-group">
          <label class="form-label">卖出单价 (元/克)</label>
          <input
            type="number"
            v-model.number="form.sellPrice"
            class="form-input"
            placeholder="请输入卖出单价"
          />
        </div>

        <div class="form-group">
          <label class="form-label">客户ID</label>
          <input
            type="number"
            v-model.number="form.customerId"
            class="form-input"
            placeholder="请输入客户ID"
          />
        </div>

        <div class="form-group">
          <label class="form-label">备注</label>
          <textarea
            v-model="form.remark"
            class="form-textarea"
            placeholder="请输入备注"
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { post } from '../../utils/request'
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

const goBack = () => {
  router.push('/')
}

const onSubmit = () => {
  post(API.TRADE.ADD, form.value).then(() => {
    router.push('/')
  }).catch(() => {
    console.error('保存交易失败')
  })
}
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
