<template>
  <view class="page-container">
    <view v-if="!hasData" class="empty-state">
      <text class="empty-icon">📊</text>
      <text class="empty-text">暂无数据，快去记录你的情绪吧</text>
      <button class="btn btn-primary mt-30" @click="goToRecord">
        开始记录
      </button>
    </view>

    <view v-else class="analysis-content">
      <!-- 统计概览 -->
      <view class="card">
        <view class="card-title">数据概览</view>
        <view class="stats-overview">
          <text class="overview-text">
            {{ analysis.dateRange }}共记录 <text class="highlight">{{ analysis.recordCount }}</text> 次情绪
          </text>
        </view>
      </view>

      <!-- 情绪占比 -->
      <view class="card emotion-ratio-card">
        <view class="card-title">情绪占比</view>
        <view class="chart-container">
          <PieChart
            canvas-id="emotionPieChart"
            :data="analysis.emotionRatio"
            :width="280"
            :height="280"
          />
        </view>
        <view class="legend-list">
          <view
            v-for="item in analysis.emotionRatio"
            :key="item.name"
            class="legend-item"
          >
            <view class="legend-left">
              <view class="legend-color" :style="{ backgroundColor: item.color }"></view>
              <text class="legend-name">{{ item.name }}</text>
            </view>
            <view class="legend-right">
              <text class="legend-count">{{ item.value }}次</text>
              <text class="legend-percentage">{{ item.percentage }}%</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 情绪趋势 -->
      <view class="card">
        <view class="card-title">情绪趋势</view>
        <BarChart
          canvas-id="emotionBarChart"
          :data="analysis.emotionTrend"
          :width="320"
          :height="220"
        />
      </view>

      <!-- 高频触发词 -->
      <view class="card" v-if="analysis.frequentWords.length > 0">
        <view class="card-title">高频触发词</view>
        <view class="tags-container">
          <view
            v-for="item in analysis.frequentWords"
            :key="item.word"
            class="tag tag-primary"
          >
            {{ item.word }} ({{ item.count }}次)
          </view>
        </view>
        <text class="hint-text">这些词汇在你的记录中经常出现</text>
      </view>

      <!-- 情绪健康度 -->
      <view class="card">
        <view class="card-title">情绪健康度</view>
        <view class="health-score">
          <view class="score-circle" :class="'score-' + healthLevel">
            <text class="score-value">{{ healthScore }}</text>
            <text class="score-label">分</text>
          </view>
          <view class="score-desc">
            <text class="score-level">{{ healthLevelText }}</text>
            <text class="score-hint">{{ healthHint }}</text>
          </view>
        </view>
        <view class="health-tips">
          <text class="tips-title">💡 建议</text>
          <text class="tips-content">{{ healthTips }}</text>
        </view>
      </view>

      <!-- 情绪统计 -->
      <view class="card">
        <view class="card-title">详细统计</view>
        <view class="stat-grid">
          <view class="stat-item">
            <text class="stat-label">最常出现</text>
            <text class="stat-value">{{ mostFrequentEmotion }}</text>
          </view>
          <view class="stat-item">
            <text class="stat-label">正面情绪</text>
            <text class="stat-value">{{ positiveRate }}%</text>
          </view>
          <view class="stat-item">
            <text class="stat-label">负面情绪</text>
            <text class="stat-value">{{ negativeRate }}%</text>
          </view>
          <view class="stat-item">
            <text class="stat-label">平均每天</text>
            <text class="stat-value">{{ avgPerDay }}次</text>
          </view>
        </view>
      </view>

      <!-- 推荐工具 -->
      <view class="card" v-if="analysis.recommendation">
        <view class="card-title">推荐工具</view>
        <view class="recommend-box" @click="goToTool(analysis.recommendation.tool)">
          <view class="recommend-info">
            <text class="recommend-title">{{ analysis.recommendation.title }}</text>
            <text class="recommend-reason">{{ analysis.recommendation.reason }}</text>
          </view>
          <text class="recommend-arrow">→</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmotionStore } from '@/stores/emotion'
import { onShow } from '@dcloudio/uni-app'
import PieChart from '@/components/PieChart.vue'
import BarChart from '@/components/BarChart.vue'

const emotionStore = useEmotionStore()

const analysis = ref({
  emotionRatio: [],
  emotionTrend: [],
  frequentWords: [],
  recommendation: null,
  recordCount: 0,
  dateRange: '最近7天'
})

const hasData = computed(() => {
  return analysis.value.recordCount > 0
})

// 计算情绪健康度（0-100分）
const healthScore = computed(() => {
  if (!hasData.value) return 0

  const positiveEmotions = ['happy', 'excited', 'calm']
  const neutralEmotions = ['平静']

  let score = 50 // 基础分

  const ratios = analysis.value.emotionRatio
  ratios.forEach(item => {
    const emotionName = item.name
    const percentage = parseFloat(item.percentage)

    if (emotionName === '开心' || emotionName === '兴奋') {
      score += percentage * 0.5 // 正面情绪加分
    } else if (emotionName === '平静') {
      score += percentage * 0.3 // 平静加分
    } else if (emotionName === '焦虑' || emotionName === '愤怒' || emotionName === '悲伤') {
      score -= percentage * 0.4 // 负面情绪减分
    }
  })

  return Math.max(0, Math.min(100, Math.round(score)))
})

// 健康等级
const healthLevel = computed(() => {
  const score = healthScore.value
  if (score >= 80) return 'excellent'
  if (score >= 60) return 'good'
  if (score >= 40) return 'normal'
  return 'low'
})

// 健康等级文字
const healthLevelText = computed(() => {
  const levels = {
    'excellent': '优秀',
    'good': '良好',
    'normal': '一般',
    'low': '需关注'
  }
  return levels[healthLevel.value]
})

// 健康提示
const healthHint = computed(() => {
  const score = healthScore.value
  if (score >= 80) return '你的情绪状态非常健康'
  if (score >= 60) return '整体情绪比较积极'
  if (score >= 40) return '情绪有些起伏'
  return '建议多关注情绪健康'
})

// 健康建议
const healthTips = computed(() => {
  const score = healthScore.value
  if (score >= 80) return '保持当前的积极心态，继续记录可以更好地了解自己的情绪规律'
  if (score >= 60) return '不错的情绪状态，可以尝试使用自助工具来保持心情愉悦'
  if (score >= 40) return '建议多使用呼吸训练和感恩日记来调节情绪'
  return '建议每天坚持使用自助工具，多关注正面的事物，必要时寻求专业帮助'
})

// 最常出现的情绪
const mostFrequentEmotion = computed(() => {
  if (!hasData.value || analysis.value.emotionRatio.length === 0) return '-'
  return analysis.value.emotionRatio[0].name
})

// 正面情绪占比
const positiveRate = computed(() => {
  if (!hasData.value) return 0
  const positive = analysis.value.emotionRatio.filter(item =>
    ['开心', '兴奋', '平静'].includes(item.name)
  )
  const total = positive.reduce((sum, item) => sum + parseFloat(item.percentage), 0)
  return total.toFixed(1)
})

// 负面情绪占比
const negativeRate = computed(() => {
  if (!hasData.value) return 0
  const negative = analysis.value.emotionRatio.filter(item =>
    ['焦虑', '愤怒', '悲伤', '疲惫', '孤独'].includes(item.name)
  )
  const total = negative.reduce((sum, item) => sum + parseFloat(item.percentage), 0)
  return total.toFixed(1)
})

// 平均每天记录次数
const avgPerDay = computed(() => {
  if (!hasData.value) return 0
  return (analysis.value.recordCount / 7).toFixed(1)
})

onMounted(() => {
  loadAnalysis()
})

onShow(() => {
  loadAnalysis()
})

const loadAnalysis = () => {
  emotionStore.init()
  const result = emotionStore.generateAnalysis()
  if (result) {
    analysis.value = result
  }
}

const goToRecord = () => {
  uni.navigateTo({
    url: '/pages/record/record'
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
.analysis-content {
  padding-bottom: 40rpx;
}

.stats-overview {
  padding: 20rpx 0;
}

.overview-text {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.highlight {
  font-size: 18px;
  font-weight: 600;
  color: #42A5F5;
  padding: 0 8rpx;
}

/* 情绪占比卡片 */
.emotion-ratio-card {
  overflow: hidden;
}

.chart-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20rpx 0;
  min-height: 280px;
}

.legend-list {
  margin-top: 40rpx;
  background-color: #F8F9FA;
  padding: 20rpx;
  border-radius: 12rpx;
}

.legend-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx;
  margin-bottom: 12rpx;
  background-color: #FFFFFF;
  border-radius: 8rpx;
  transition: all 0.3s;
}

.legend-item:last-child {
  margin-bottom: 0;
}

.legend-item:active {
  transform: scale(0.98);
  background-color: #F5F5F5;
}

.legend-left {
  display: flex;
  align-items: center;
  flex: 1;
}

.legend-color {
  width: 32rpx;
  height: 32rpx;
  border-radius: 6rpx;
  margin-right: 20rpx;
  flex-shrink: 0;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.legend-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.legend-right {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.legend-count {
  font-size: 14px;
  color: #666;
}

.legend-percentage {
  font-size: 18px;
  font-weight: 600;
  color: #42A5F5;
  min-width: 60rpx;
  text-align: right;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 20rpx;
}

.hint-text {
  display: block;
  font-size: 12px;
  color: #999;
  margin-top: 10rpx;
}

.recommend-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
  background-color: #F8F9FA;
  border-radius: 12rpx;
  transition: all 0.3s;
}

.recommend-box:active {
  background-color: #E9ECEF;
}

.recommend-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.recommend-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.recommend-reason {
  font-size: 14px;
  color: #666;
}

.recommend-arrow {
  font-size: 24px;
  color: #42A5F5;
  margin-left: 20rpx;
}

/* 情绪健康度 */
.health-score {
  display: flex;
  align-items: center;
  gap: 30rpx;
  padding: 30rpx 0;
}

.score-circle {
  width: 140rpx;
  height: 140rpx;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.score-circle.score-excellent {
  background: linear-gradient(135deg, #66BB6A 0%, #4CAF50 100%);
}

.score-circle.score-good {
  background: linear-gradient(135deg, #42A5F5 0%, #1E88E5 100%);
}

.score-circle.score-normal {
  background: linear-gradient(135deg, #FFA726 0%, #FB8C00 100%);
}

.score-circle.score-low {
  background: linear-gradient(135deg, #EF5350 0%, #E53935 100%);
}

.score-value {
  font-size: 40px;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1;
}

.score-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 4rpx;
}

.score-desc {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.score-level {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.score-hint {
  font-size: 14px;
  color: #666;
}

.health-tips {
  background-color: #FFF9E6;
  padding: 20rpx;
  border-radius: 12rpx;
  border-left: 4rpx solid #FFD54F;
}

.tips-title {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #F57C00;
  margin-bottom: 8rpx;
}

.tips-content {
  display: block;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 详细统计 */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24rpx;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx;
  background-color: #F8F9FA;
  border-radius: 12rpx;
}

.stat-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 8rpx;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #42A5F5;
}
</style>
