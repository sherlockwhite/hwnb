<template>
  <view class="page-container gratitude-page">
    <view class="intro-section card">
      <text class="intro-title">感恩日记</text>
      <text class="intro-desc">记录生活中值得感恩的人和事，培养积极心态</text>
    </view>

    <view class="prompts-section card">
      <text class="prompts-title">今天你想感谢...</text>
      <view class="prompts-list">
        <view
          v-for="(prompt, index) in prompts"
          :key="index"
          class="prompt-item"
          :class="{ active: selectedPrompt === index }"
          @click="selectPrompt(index)"
        >
          <text class="prompt-icon">{{ prompt.icon }}</text>
          <text class="prompt-text">{{ prompt.text }}</text>
        </view>
      </view>
    </view>

    <view v-if="selectedPrompt !== null" class="gratitude-section card">
      <text class="gratitude-label">写下你的感恩</text>
      <textarea
        v-model="content"
        class="gratitude-textarea"
        :placeholder="currentPlaceholder"
        :auto-height="true"
        :maxlength="300"
      />
      <text class="char-count">{{ content.length }}/300</text>
    </view>

    <view v-if="selectedPrompt !== null" class="btn-group">
      <button class="btn btn-primary btn-large" @click="saveGratitude">
        保存感恩日记
      </button>
    </view>

    <!-- 成功提示 -->
    <view v-if="showSuccess" class="success-toast">
      已保存 ✓
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { saveToolRecord } from '@/utils/storage'

const prompts = [
  { icon: '👤', text: '感谢的人', placeholder: '写下你想感谢的人，以及感谢的原因...' },
  { icon: '✨', text: '发生的美好事情', placeholder: '今天有什么美好的事情发生？' },
  { icon: '🎁', text: '拥有的东西', placeholder: '你拥有什么值得感恩的东西？' },
  { icon: '💪', text: '自己的努力', placeholder: '为自己的哪些努力和进步感到骄傲？' },
  { icon: '🌈', text: '其他感恩的事', placeholder: '还有什么让你心怀感恩的事情？' }
]

const selectedPrompt = ref(null)
const content = ref('')
const showSuccess = ref(false)

const currentPlaceholder = computed(() => {
  if (selectedPrompt.value === null) return ''
  return prompts[selectedPrompt.value].placeholder
})

const selectPrompt = (index) => {
  selectedPrompt.value = index
}

const saveGratitude = () => {
  if (!content.value.trim()) {
    uni.showToast({
      title: '请先写下你的感恩',
      icon: 'none'
    })
    return
  }

  const prompt = prompts[selectedPrompt.value]
  saveToolRecord('gratitude', `${prompt.text}：${content.value}`)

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
.gratitude-page {
  background: linear-gradient(180deg, #FFF9C4 0%, #F5F5F5 100%);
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
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16rpx;
}

.prompt-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32rpx 20rpx;
  background-color: #FFFFFF;
  border-radius: 16rpx;
  border: 3rpx solid transparent;
  transition: all 0.3s;
}

.prompt-item.active {
  background-color: #FFF9E6;
  border-color: #FFD54F;
}

.prompt-item:active {
  transform: scale(0.95);
}

.prompt-icon {
  font-size: 48rpx;
  margin-bottom: 16rpx;
}

.prompt-text {
  font-size: 14px;
  color: #333;
  text-align: center;
}

.gratitude-section {
  margin-bottom: 30rpx;
}

.gratitude-label {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20rpx;
}

.gratitude-textarea {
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
