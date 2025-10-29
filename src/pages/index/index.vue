<template>
  <view class="page-container">
    <!-- 问候语 -->
    <view class="greeting-section">
      <text class="greeting-text">你好{{ userInfo.nickname ? '，' + userInfo.nickname : '' }}</text>
      <text class="greeting-date">{{ currentDate }}</text>
    </view>

    <!-- 统计卡片 -->
    <view class="stats-card card">
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-value">{{ totalCount }}</text>
          <text class="stat-label">累计记录</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ todayCount }}</text>
          <text class="stat-label">今日记录</text>
        </view>
      </view>
    </view>

    <!-- 主要操作按钮 -->
    <view class="action-buttons">
      <view class="action-btn primary-action" @click="goToRecord">
        <text class="action-icon">✍️</text>
        <text class="action-title">记录情绪</text>
        <text class="action-desc">快速记录当前心情</text>
      </view>

      <view class="action-btn secondary-action" @click="goToAnalysis">
        <text class="action-icon">📊</text>
        <text class="action-title">查看分析</text>
        <text class="action-desc">了解情绪趋势</text>
      </view>
    </view>

    <!-- 今日推荐工具 -->
    <view class="recommend-section" v-if="recommendation">
      <view class="section-header">
        <text class="section-title">今日推荐</text>
      </view>
      <view class="recommend-card card" @click="goToTool(recommendation.tool)">
        <view class="recommend-content">
          <text class="recommend-title">{{ recommendation.title }}</text>
          <text class="recommend-reason">{{ recommendation.reason }}</text>
        </view>
        <text class="recommend-arrow">→</text>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="shortcuts-section">
      <view class="section-header">
        <text class="section-title">快捷入口</text>
      </view>
      <view class="shortcuts-grid">
        <view class="shortcut-item" @click="goToTools">
          <text class="shortcut-icon">🧘</text>
          <text class="shortcut-label">自助工具</text>
        </view>
        <view class="shortcut-item" @click="goToHistory">
          <text class="shortcut-icon">📝</text>
          <text class="shortcut-label">我的记录</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmotionStore } from '@/stores/emotion'
import { onShow } from '@dcloudio/uni-app'

const emotionStore = useEmotionStore()

const userInfo = computed(() => emotionStore.userInfo)
const totalCount = computed(() => emotionStore.totalCount)
const todayCount = computed(() => emotionStore.todayCount)
const recommendation = ref(null)

const currentDate = computed(() => {
  const now = new Date()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const weekDays = ['日', '一', '二', '三', '四', '五', '六']
  const weekDay = weekDays[now.getDay()]
  return `${month}月${day}日 星期${weekDay}`
})

onMounted(() => {
  emotionStore.init()
  loadRecommendation()
})

onShow(() => {
  emotionStore.init()
  loadRecommendation()
})

const loadRecommendation = () => {
  const analysis = emotionStore.generateAnalysis()
  if (analysis && analysis.recommendation) {
    recommendation.value = analysis.recommendation
  }
}

const goToRecord = () => {
  uni.navigateTo({
    url: '/pages/record/record'
  })
}

const goToAnalysis = () => {
  uni.switchTab({
    url: '/pages/analysis/analysis'
  })
}

const goToTools = () => {
  uni.switchTab({
    url: '/pages/tools/tools'
  })
}

const goToHistory = () => {
  uni.switchTab({
    url: '/pages/history/history'
  })
}

const goToTool = (toolType) => {
  const toolPages = {
    breathing: '/pages/tools/breathing',
    writing: '/pages/tools/writing',
    gratitude: '/pages/tools/gratitude'
  }
  uni.navigateTo({
    url: toolPages[toolType] || '/pages/tools/tools'
  })
}
</script>

<style lang="scss" scoped>
.greeting-section {
  margin-bottom: 30rpx;
  padding: 20rpx 0;
}

.greeting-text {
  display: block;
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.greeting-date {
  display: block;
  font-size: 14px;
  color: #999;
}

.stats-card {
  margin-bottom: 40rpx;
}

.stats-row {
  display: flex;
  align-items: center;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 32px;
  font-weight: 600;
  color: #42A5F5;
  margin-bottom: 8rpx;
}

.stat-label {
  display: block;
  font-size: 14px;
  color: #999;
}

.stat-divider {
  width: 1rpx;
  height: 60rpx;
  background-color: #E0E0E0;
}

.action-buttons {
  display: flex;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.action-btn {
  flex: 1;
  padding: 40rpx 30rpx;
  border-radius: 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s;
}

.action-btn:active {
  transform: scale(0.96);
}

.primary-action {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.secondary-action {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.action-icon {
  font-size: 48rpx;
  margin-bottom: 16rpx;
}

.action-title {
  font-size: 18px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 8rpx;
}

.action-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.recommend-section,
.shortcuts-section {
  margin-bottom: 40rpx;
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.recommend-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.3s;
}

.recommend-card:active {
  background-color: #F8F8F8;
  transform: scale(0.98);
}

.recommend-content {
  flex: 1;
}

.recommend-title {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.recommend-reason {
  display: block;
  font-size: 14px;
  color: #666;
}

.recommend-arrow {
  font-size: 24px;
  color: #42A5F5;
}

.shortcuts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.shortcut-item {
  background-color: #FFFFFF;
  padding: 40rpx 20rpx;
  border-radius: 16rpx;
  text-align: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
}

.shortcut-item:active {
  background-color: #F8F8F8;
  transform: scale(0.96);
}

.shortcut-icon {
  display: block;
  font-size: 48rpx;
  margin-bottom: 16rpx;
}

.shortcut-label {
  display: block;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}
</style>
