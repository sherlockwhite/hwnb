<template>
  <view class="page-container writing-page">
    <view class="intro-section card">
      <text class="intro-title">正念书写</text>
      <text class="intro-desc">通过引导式书写，帮助你表达情绪、理清思绪</text>
    </view>

    <view class="prompts-section card">
      <text class="prompts-title">选择一个话题开始书写</text>
      <view class="prompts-list">
        <view
          v-for="(prompt, index) in prompts"
          :key="index"
          class="prompt-item"
          :class="{ active: selectedPrompt === index }"
          @click="selectPrompt(index)"
        >
          <text class="prompt-text">{{ prompt }}</text>
        </view>
      </view>
    </view>

    <view v-if="selectedPrompt !== null" class="writing-section card">
      <text class="writing-label">开始书写</text>
      <textarea
        v-model="content"
        class="writing-textarea"
        placeholder="在这里自由表达你的想法和感受..."
        :auto-height="true"
        :maxlength="500"
      />
      <text class="char-count">{{ content.length }}/500</text>
    </view>

    <view v-if="selectedPrompt !== null" class="btn-group">
      <button class="btn btn-primary btn-large" @click="saveWriting">
        保存书写
      </button>
    </view>

    <!-- 成功提示 -->
    <view v-if="showSuccess" class="success-toast">
      书写已保存 ✓
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { saveToolRecord } from '@/utils/storage'

const prompts = [
  '今天最让你开心的一件事是什么？',
  '此刻你最想对自己说的话是什么？',
  '最近让你感到焦虑的事情是什么？你打算如何应对？',
  '描述一个让你感到平静的场景或时刻',
  '你希望明天的自己是什么样的？'
]

const selectedPrompt = ref(null)
const content = ref('')
const showSuccess = ref(false)

const selectPrompt = (index) => {
  selectedPrompt.value = index
}

const saveWriting = () => {
  if (!content.value.trim()) {
    uni.showToast({
      title: '请先写点什么',
      icon: 'none'
    })
    return
  }

  const prompt = prompts[selectedPrompt.value]
  saveToolRecord('writing', `${prompt}\n${content.value}`)

  showSuccess.value = true
  setTimeout(() => {
    showSuccess.value = false
    content.value = ''
    selectedPrompt.value = null
    uni.navigateBack()
  }, 1000)
}
</script>

<style lang="scss" scoped>
.writing-page {
  background: linear-gradient(180deg, #E8F5E9 0%, #F5F5F5 100%);
}

.intro-section {
  text-align: center;
  margin-bottom: 30rpx;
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
}

.prompts-section {
  margin-bottom: 30rpx;
}

.prompts-title {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
}

.prompts-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.prompt-item {
  padding: 24rpx;
  background-color: #F8F9FA;
  border-radius: 12rpx;
  border: 2rpx solid transparent;
  transition: all 0.3s;
}

.prompt-item.active {
  background-color: #E8F5E9;
  border-color: #66BB6A;
}

.prompt-item:active {
  transform: scale(0.98);
}

.prompt-text {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.writing-section {
  margin-bottom: 30rpx;
}

.writing-label {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20rpx;
}

.writing-textarea {
  width: 100%;
  min-height: 300rpx;
  padding: 24rpx;
  background-color: #FFFFFF;
  border-radius: 12rpx;
  border: 2rpx solid #E0E0E0;
  font-size: 16px;
  line-height: 1.8;
}

.char-count {
  display: block;
  text-align: right;
  font-size: 12px;
  color: #999;
  margin-top: 12rpx;
}

.success-toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.7);
  color: #FFFFFF;
  padding: 30rpx 50rpx;
  border-radius: 12rpx;
  font-size: 16px;
  z-index: 9999;
}
</style>
