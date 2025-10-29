<template>
  <view class="page-container breathing-page">
    <view class="intro-section card">
      <text class="intro-title">呼吸训练</text>
      <text class="intro-desc">通过有节奏的呼吸练习，帮助你放松身心、缓解焦虑</text>
    </view>

    <view v-if="!isTraining" class="start-section">
      <view class="guide-card card">
        <text class="guide-title">练习方法</text>
        <view class="guide-steps">
          <view class="step-item">
            <text class="step-number">1</text>
            <text class="step-text">吸气5秒：慢慢吸气，感受腹部隆起</text>
          </view>
          <view class="step-item">
            <text class="step-number">2</text>
            <text class="step-text">屏住2秒：保持呼吸，让身体放松</text>
          </view>
          <view class="step-item">
            <text class="step-number">3</text>
            <text class="step-text">呼气5秒：缓慢呼气，释放紧张感</text>
          </view>
        </view>
      </view>

      <button class="btn btn-primary btn-large start-btn" @click="startTraining">
        开始训练
      </button>
    </view>

    <view v-else class="training-section">
      <!-- 进度显示 -->
      <view class="progress-section card">
        <text class="cycle-text">第 {{ currentCycle }}/{{ totalCycles }} 轮</text>
        <view class="progress-bar">
          <view class="progress-fill" :style="{ width: progress + '%' }"></view>
        </view>
      </view>

      <!-- 呼吸指导 -->
      <view class="breath-guide card">
        <text class="breath-phase">{{ currentPhase }}</text>
        <text class="breath-instruction">{{ currentInstruction }}</text>
        <text class="breath-timer">{{ countdown }}</text>
      </view>

      <!-- 控制按钮 -->
      <view class="control-buttons">
        <button class="btn btn-secondary" @click="pauseTraining">
          {{ isPaused ? '继续' : '暂停' }}
        </button>
        <button class="btn btn-secondary" @click="stopTraining">
          结束
        </button>
      </view>
    </view>

    <!-- 完成提示 -->
    <view v-if="showComplete" class="complete-modal">
      <view class="complete-content card">
        <text class="complete-icon">✓</text>
        <text class="complete-title">训练完成</text>
        <text class="complete-text">你已完成 {{ totalCycles }} 轮呼吸训练</text>
        <button class="btn btn-primary btn-block" @click="closeComplete">
          完成
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { saveToolRecord } from '@/utils/storage'

const isTraining = ref(false)
const isPaused = ref(false)
const showComplete = ref(false)

const currentCycle = ref(1)
const totalCycles = ref(5)
const currentStep = ref(0) // 0: 吸气, 1: 屏住, 2: 呼气
const countdown = ref(5)

const stepDurations = [5, 2, 5] // 吸气5秒、屏住2秒、呼气5秒
const stepNames = ['吸气', '屏住', '呼气']
const stepInstructions = [
  '慢慢吸气，感受腹部隆起',
  '保持呼吸，让身体放松',
  '缓慢呼气，释放紧张感'
]

let timer = null

const currentPhase = ref('')
const currentInstruction = ref('')
const progress = ref(0)

const startTraining = () => {
  isTraining.value = true
  currentCycle.value = 1
  currentStep.value = 0
  startStep()
}

const startStep = () => {
  countdown.value = stepDurations[currentStep.value]
  currentPhase.value = stepNames[currentStep.value]
  currentInstruction.value = stepInstructions[currentStep.value]
  updateProgress()
  runTimer()
}

const runTimer = () => {
  timer = setInterval(() => {
    if (isPaused.value) return

    countdown.value--

    if (countdown.value <= 0) {
      clearInterval(timer)
      nextStep()
    }
  }, 1000)
}

const nextStep = () => {
  currentStep.value++

  if (currentStep.value >= stepDurations.length) {
    currentStep.value = 0
    currentCycle.value++

    if (currentCycle.value > totalCycles.value) {
      completeTraining()
      return
    }
  }

  startStep()
}

const updateProgress = () => {
  const totalSteps = totalCycles.value * stepDurations.length
  const completedSteps = (currentCycle.value - 1) * stepDurations.length + currentStep.value
  progress.value = (completedSteps / totalSteps) * 100
}

const pauseTraining = () => {
  isPaused.value = !isPaused.value
}

const stopTraining = () => {
  clearInterval(timer)
  isTraining.value = false
  isPaused.value = false

  // 保存使用记录
  saveToolRecord('breathing', `完成${currentCycle.value - 1}轮呼吸训练`)
}

const completeTraining = () => {
  clearInterval(timer)
  isTraining.value = false
  showComplete.value = true

  // 保存使用记录
  saveToolRecord('breathing', `完成${totalCycles.value}轮完整呼吸训练`)
}

const closeComplete = () => {
  showComplete.value = false
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
.breathing-page {
  background: linear-gradient(180deg, #E3F2FD 0%, #F5F5F5 100%);
}

.intro-section {
  text-align: center;
  margin-bottom: 40rpx;
}

.intro-title {
  display: block;
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12rpx;
}

.intro-desc {
  display: block;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.guide-card {
  margin-bottom: 40rpx;
}

.guide-title {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
}

.guide-steps {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 20rpx;
}

.step-number {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #42A5F5;
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-text {
  flex: 1;
  font-size: 14px;
  color: #666;
  line-height: 48rpx;
}

.start-btn {
  margin-top: 20rpx;
}

.training-section {
  display: flex;
  flex-direction: column;
  gap: 40rpx;
}

.progress-section {
  text-align: center;
}

.cycle-text {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 20rpx;
}

.breath-guide {
  text-align: center;
  padding: 80rpx 40rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #FFFFFF;
}

.breath-phase {
  display: block;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20rpx;
}

.breath-instruction {
  display: block;
  font-size: 16px;
  margin-bottom: 40rpx;
  opacity: 0.9;
}

.breath-timer {
  display: block;
  font-size: 64px;
  font-weight: 700;
}

.control-buttons {
  display: flex;
  gap: 20rpx;
}

.control-buttons .btn {
  flex: 1;
}

.complete-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  padding: 60rpx;
}

.complete-content {
  text-align: center;
  padding: 60rpx 40rpx;
}

.complete-icon {
  display: block;
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #66BB6A;
  color: #FFFFFF;
  font-size: 64rpx;
  line-height: 120rpx;
  margin: 0 auto 30rpx;
}

.complete-title {
  display: block;
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16rpx;
}

.complete-text {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 40rpx;
}
</style>
