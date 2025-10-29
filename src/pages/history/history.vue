<template>
  <view class="page-container">
    <view v-if="records.length === 0" class="empty-state">
      <text class="empty-icon">📝</text>
      <text class="empty-text">暂无记录</text>
      <button class="btn btn-primary mt-30" @click="goToRecord">
        开始记录
      </button>
    </view>

    <view v-else class="history-content">
      <!-- 操作栏 -->
      <view class="action-bar">
        <text class="record-count">共 {{ records.length }} 条记录</text>
        <text class="clear-btn" @click="confirmClear">清空记录</text>
      </view>

      <!-- 记录列表 -->
      <view class="records-list">
        <view
          v-for="record in records"
          :key="record.id"
          class="record-item list-item"
        >
          <view class="record-header">
            <view class="emotion-info">
              <text class="emotion-emoji">{{ record.emoji }}</text>
              <text class="emotion-type">{{ getEmotionLabel(record.emotionType) }}</text>
            </view>
            <text class="record-time">{{ formatTime(record.createTime) }}</text>
          </view>
          <text v-if="record.remark" class="record-remark">{{ record.remark }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmotionStore } from '@/stores/emotion'
import { getEmotionConfig } from '@/utils/emotion'
import { onShow } from '@dcloudio/uni-app'

const emotionStore = useEmotionStore()

const records = computed(() => emotionStore.records)

onMounted(() => {
  emotionStore.init()
})

onShow(() => {
  emotionStore.init()
})

const getEmotionLabel = (emotionType) => {
  const config = getEmotionConfig(emotionType)
  return config.label
}

const formatTime = (timeStr) => {
  const date = new Date(timeStr)
  const now = new Date()
  const diff = now - date

  // 今天
  if (date.toDateString() === now.toDateString()) {
    return `今天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
  }

  // 昨天
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  if (date.toDateString() === yesterday.toDateString()) {
    return `昨天 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
  }

  // 一周内
  if (diff < 7 * 24 * 60 * 60 * 1000) {
    const weekDays = ['日', '一', '二', '三', '四', '五', '六']
    return `星期${weekDays[date.getDay()]} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
  }

  // 更早
  return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
}

const confirmClear = () => {
  uni.showModal({
    title: '确认清空',
    content: '确定要清空所有记录吗？此操作不可恢复',
    confirmText: '确定',
    cancelText: '取消',
    success: (res) => {
      if (res.confirm) {
        const success = emotionStore.clearAllRecords()
        if (success) {
          uni.showToast({
            title: '已清空',
            icon: 'success'
          })
        } else {
          uni.showToast({
            title: '清空失败',
            icon: 'none'
          })
        }
      }
    }
  })
}

const goToRecord = () => {
  uni.navigateTo({
    url: '/pages/record/record'
  })
}
</script>

<style lang="scss" scoped>
.history-content {
  padding-bottom: 40rpx;
}

.action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
  margin-bottom: 20rpx;
}

.record-count {
  font-size: 14px;
  color: #666;
}

.clear-btn {
  font-size: 14px;
  color: #EF5350;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  background-color: rgba(239, 83, 80, 0.1);
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.record-item {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.record-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.emotion-info {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.emotion-emoji {
  font-size: 32rpx;
}

.emotion-type {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.record-time {
  font-size: 12px;
  color: #999;
}

.record-remark {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  padding-left: 48rpx;
}
</style>
