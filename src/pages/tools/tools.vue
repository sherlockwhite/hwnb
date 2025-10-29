<template>
  <view class="page-container">
    <view class="tools-intro card">
      <text class="intro-title">自助工具</text>
      <text class="intro-desc">选择适合的工具，帮助你调节情绪、缓解压力</text>
    </view>

    <view class="tools-list">
      <view class="tool-card card" @click="goToTool('breathing')">
        <view class="tool-header">
          <text class="tool-icon">🧘</text>
          <view class="tool-info">
            <text class="tool-title">呼吸训练</text>
            <text class="tool-tag">缓解焦虑</text>
          </view>
        </view>
        <text class="tool-desc">通过有节奏的呼吸练习，帮助放松身心，缓解焦虑和紧张情绪</text>
        <view class="tool-features">
          <text class="feature-item">• 5-2-5节奏呼吸</text>
          <text class="feature-item">• 简单易学</text>
          <text class="feature-item">• 快速见效</text>
        </view>
      </view>

      <view class="tool-card card" @click="goToTool('writing')">
        <view class="tool-header">
          <text class="tool-icon">✍️</text>
          <view class="tool-info">
            <text class="tool-title">正念书写</text>
            <text class="tool-tag">释放情绪</text>
          </view>
        </view>
        <text class="tool-desc">通过引导式书写，帮助你表达情绪、理清思绪、释放内心压力</text>
        <view class="tool-features">
          <text class="feature-item">• 引导式提问</text>
          <text class="feature-item">• 自由表达</text>
          <text class="feature-item">• 深度思考</text>
        </view>
      </view>

      <view class="tool-card card" @click="goToTool('gratitude')">
        <view class="tool-header">
          <text class="tool-icon">🙏</text>
          <view class="tool-info">
            <text class="tool-title">感恩日记</text>
            <text class="tool-tag">提升幸福感</text>
          </view>
        </view>
        <text class="tool-desc">记录生活中值得感恩的人和事，培养积极心态，提升幸福感</text>
        <view class="tool-features">
          <text class="feature-item">• 聚焦美好</text>
          <text class="feature-item">• 培养感恩</text>
          <text class="feature-item">• 正向思维</text>
        </view>
      </view>
    </view>

    <view class="tips-section card">
      <text class="tips-title">💡 使用提示</text>
      <text class="tips-item">• 建议每天至少使用一次工具</text>
      <text class="tips-item">• 选择适合当前情绪状态的工具</text>
      <text class="tips-item">• 坚持练习会有更好的效果</text>
    </view>
  </view>
</template>

<script setup>
const goToTool = (toolType) => {
  const toolPages = {
    breathing: '/pages/tools/breathing',
    writing: '/pages/tools/writing',
    gratitude: '/pages/tools/gratitude'
  }
  uni.navigateTo({
    url: toolPages[toolType]
  })
}
</script>

<style lang="scss" scoped>
.tools-intro {
  margin-bottom: 30rpx;
  text-align: center;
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

.tools-list {
  margin-bottom: 30rpx;
}

.tool-card {
  margin-bottom: 24rpx;
  transition: all 0.3s;
}

.tool-card:active {
  transform: scale(0.98);
  background-color: #F8F8F8;
}

.tool-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.tool-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.tool-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tool-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.tool-tag {
  font-size: 12px;
  color: #42A5F5;
  background-color: rgba(66, 165, 245, 0.1);
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  align-self: flex-start;
}

.tool-desc {
  display: block;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 20rpx;
}

.tool-features {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.feature-item {
  font-size: 12px;
  color: #999;
}

.tips-section {
  background-color: #FFF9E6;
  border: 2rpx solid #FFE082;
}

.tips-title {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #F57C00;
  margin-bottom: 16rpx;
}

.tips-item {
  display: block;
  font-size: 12px;
  color: #666;
  line-height: 2;
}
</style>
