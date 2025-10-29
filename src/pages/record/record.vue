<template>
  <view class="page-container">
    <view class="record-form">
      <!-- 情绪类型选择 -->
      <view class="form-section">
        <view class="section-title">
          <text>选择你的情绪</text>
          <text class="required">*</text>
        </view>
        <view class="emotion-selector">
          <view
            v-for="emotion in emotionTypes"
            :key="emotion.value"
            class="emotion-item"
            :class="{ active: formData.emotionType === emotion.value }"
            @click="selectEmotion(emotion.value)"
          >
            <text class="emotion-emoji">{{ emotion.emoji }}</text>
            <text class="emotion-label">{{ emotion.label }}</text>
          </view>
        </view>
      </view>

      <!-- 表情选择 -->
      <view class="form-section">
        <view class="section-title">
          <text>选择表情</text>
          <text class="optional">（可选）</text>
        </view>
        <view class="emoji-display" @click="showEmojiPicker = !showEmojiPicker">
          <text class="selected-emoji">{{ formData.emoji || '点击选择表情' }}</text>
          <text class="dropdown-icon">{{ showEmojiPicker ? '▲' : '▼' }}</text>
        </view>
        <view v-if="showEmojiPicker" class="emoji-picker card">
          <text
            v-for="(emoji, index) in commonEmojis"
            :key="index"
            class="emoji-item"
            @click="selectEmoji(emoji)"
          >
            {{ emoji }}
          </text>
        </view>
      </view>

      <!-- 备注输入 -->
      <view class="form-section">
        <view class="section-title">
          <text>简单描述</text>
          <text class="optional">（可选，{{ formData.remark.length }}/100字）</text>
        </view>
        <textarea
          class="remark-textarea"
          v-model="formData.remark"
          placeholder="发生了什么让你有这样的情绪？（如：今天被领导批评了）"
          maxlength="100"
          :auto-height="true"
        />
      </view>

      <!-- 保存按钮 -->
      <view class="btn-group">
        <button class="btn btn-primary btn-large" @click="saveRecord">
          保存记录
        </button>
      </view>
    </view>

    <!-- 成功提示 -->
    <view v-if="showSuccess" class="success-toast">
      记录成功 ✓
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useEmotionStore } from '@/stores/emotion'
import { EMOTION_TYPES, COMMON_EMOJIS } from '@/utils/emotion'

const emotionStore = useEmotionStore()

const emotionTypes = EMOTION_TYPES
const commonEmojis = COMMON_EMOJIS

const formData = reactive({
  emotionType: '',
  emoji: '',
  remark: ''
})

const showEmojiPicker = ref(false)
const showSuccess = ref(false)

const selectEmotion = (emotionType) => {
  formData.emotionType = emotionType
  const emotion = emotionTypes.find(e => e.value === emotionType)
  if (emotion && !formData.emoji) {
    formData.emoji = emotion.emoji
  }
}

const selectEmoji = (emoji) => {
  formData.emoji = emoji
  showEmojiPicker.value = false
}

const saveRecord = () => {
  if (!formData.emotionType) {
    uni.showToast({
      title: '请选择情绪类型',
      icon: 'none'
    })
    return
  }

  const success = emotionStore.addRecord({
    emotionType: formData.emotionType,
    emoji: formData.emoji,
    remark: formData.remark.trim()
  })

  if (success) {
    // 显示成功提示
    showSuccess.value = true
    setTimeout(() => {
      showSuccess.value = false
      // 重置表单
      formData.emotionType = ''
      formData.emoji = ''
      formData.remark = ''
      // 返回上一页
      uni.navigateBack()
    }, 1000)
  } else {
    uni.showToast({
      title: '保存失败，请重试',
      icon: 'none'
    })
  }
}
</script>

<style lang="scss" scoped>
.record-form {
  padding-bottom: 40rpx;
}

.form-section {
  margin-bottom: 50rpx;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
  display: flex;
  align-items: center;
}

.required {
  color: #EF5350;
  margin-left: 8rpx;
}

.optional {
  font-size: 14px;
  font-weight: normal;
  color: #999;
  margin-left: 8rpx;
}

.emoji-display {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
  background-color: #FFFFFF;
  border-radius: 12rpx;
  border: 2rpx solid #E0E0E0;
}

.selected-emoji {
  font-size: 16px;
  color: #333;
}

.dropdown-icon {
  color: #999;
  font-size: 12px;
}

.remark-textarea {
  width: 100%;
  min-height: 200rpx;
  padding: 24rpx;
  background-color: #FFFFFF;
  border-radius: 12rpx;
  border: 2rpx solid #E0E0E0;
  font-size: 16px;
  line-height: 1.6;
}

.btn-group {
  margin-top: 60rpx;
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
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
</style>
