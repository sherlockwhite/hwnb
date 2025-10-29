<template>
  <view class="bar-chart">
    <canvas
      :canvas-id="canvasId"
      :id="canvasId"
      class="canvas"
      :style="{ width: width + 'px', height: height + 'px' }"
    ></canvas>
  </view>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  canvasId: {
    type: String,
    default: 'barChart'
  },
  data: {
    type: Array,
    default: () => []
  },
  width: {
    type: Number,
    default: 320
  },
  height: {
    type: Number,
    default: 200
  }
})

let ctx = null

onMounted(() => {
  setTimeout(() => {
    initChart()
  }, 500)
})

watch(() => props.data, () => {
  initChart()
}, { deep: true })

const initChart = () => {
  if (!props.data || props.data.length === 0) return

  ctx = uni.createCanvasContext(props.canvasId)
  if (!ctx) return

  const padding = 40
  const chartWidth = props.width - padding * 2
  const chartHeight = props.height - padding * 2

  const maxCount = Math.max(...props.data.map(item => item.count))
  const barWidth = chartWidth / props.data.length - 10

  // 绘制背景
  ctx.setFillStyle('#FFFFFF')
  ctx.fillRect(0, 0, props.width, props.height)

  // 绘制坐标轴
  ctx.setStrokeStyle('#E0E0E0')
  ctx.setLineWidth(1)
  ctx.beginPath()
  ctx.moveTo(padding, padding)
  ctx.lineTo(padding, props.height - padding)
  ctx.lineTo(props.width - padding, props.height - padding)
  ctx.stroke()

  // 绘制柱状图
  props.data.forEach((item, index) => {
    const barHeight = maxCount > 0 ? (item.count / maxCount) * chartHeight : 0
    const x = padding + index * (chartWidth / props.data.length) + 5
    const y = props.height - padding - barHeight

    ctx.setFillStyle('#42A5F5')
    ctx.fillRect(x, y, barWidth, barHeight)

    // 绘制日期
    ctx.setFontSize(10)
    ctx.setFillStyle('#666')
    ctx.setTextAlign('center')
    ctx.fillText(item.date, x + barWidth / 2, props.height - padding + 20)

    // 绘制数值
    if (item.count > 0) {
      ctx.setFontSize(12)
      ctx.setFillStyle('#333')
      ctx.fillText(item.count, x + barWidth / 2, y - 8)
    }
  })

  ctx.draw()
}
</script>

<style lang="scss" scoped>
.bar-chart {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
}

.canvas {
  display: block;
}
</style>
