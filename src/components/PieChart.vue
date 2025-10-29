<template>
  <view class="pie-chart">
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
    default: 'pieChart'
  },
  data: {
    type: Array,
    default: () => []
  },
  width: {
    type: Number,
    default: 300
  },
  height: {
    type: Number,
    default: 300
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

  const centerX = props.width / 2
  const centerY = props.height / 2
  const radius = Math.min(centerX, centerY) - 60 // 增加边距，避免文字溢出

  let startAngle = -Math.PI / 2
  const total = props.data.reduce((sum, item) => sum + item.value, 0)

  // 绘制饼图扇形和文字
  props.data.forEach((item, index) => {
    const angle = (item.value / total) * 2 * Math.PI
    const endAngle = startAngle + angle

    // 绘制扇形
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.arc(centerX, centerY, radius, startAngle, endAngle)
    ctx.closePath()
    ctx.setFillStyle(item.color || '#42A5F5')
    ctx.fill()

    // 绘制白色分隔线
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(
      centerX + Math.cos(startAngle) * radius,
      centerY + Math.sin(startAngle) * radius
    )
    ctx.setStrokeStyle('#FFFFFF')
    ctx.setLineWidth(2)
    ctx.stroke()

    // 在扇形上绘制文字（只在扇形足够大时显示）
    if (angle > 0.2) { // 只有角度大于约11度时才显示文字
      const labelAngle = startAngle + angle / 2
      const labelRadius = radius * 0.65 // 文字位置在扇形的 65% 处
      const labelX = centerX + Math.cos(labelAngle) * labelRadius
      const labelY = centerY + Math.sin(labelAngle) * labelRadius

      ctx.setTextAlign('center')
      ctx.setTextBaseline('middle')
      ctx.setFontSize(14)
      ctx.setFillStyle('#FFFFFF')
      ctx.fillText(item.name, labelX, labelY - 8)

      // 显示百分比
      ctx.setFontSize(12)
      ctx.fillText(item.percentage + '%', labelX, labelY + 8)
    }

    startAngle = endAngle
  })

  // 绘制最后一条分隔线
  ctx.beginPath()
  ctx.moveTo(centerX, centerY)
  ctx.lineTo(
    centerX + Math.cos(startAngle) * radius,
    centerY + Math.sin(startAngle) * radius
  )
  ctx.setStrokeStyle('#FFFFFF')
  ctx.setLineWidth(2)
  ctx.stroke()

  // 绘制中心文字
  ctx.setTextAlign('center')
  ctx.setTextBaseline('middle')

  // 总记录数
  ctx.setFontSize(28)
  ctx.setFillStyle('#333')
  ctx.fillText(total, centerX, centerY - 15)

  // 标签文字
  ctx.setFontSize(12)
  ctx.setFillStyle('#999')
  ctx.fillText('次记录', centerX, centerY + 12)

  ctx.draw()
}
</script>

<style lang="scss" scoped>
.pie-chart {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
}

.canvas {
  display: block;
}
</style>
