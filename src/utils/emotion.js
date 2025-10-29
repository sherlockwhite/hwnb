/**
 * 情绪相关的工具函数和常量定义
 */

// 情绪类型定义
export const EMOTION_TYPES = [
  { label: '开心', value: 'happy', emoji: '😊', color: '#FFD54F' },
  { label: '焦虑', value: 'anxious', emoji: '😰', color: '#FF7043' },
  { label: '愤怒', value: 'angry', emoji: '😠', color: '#EF5350' },
  { label: '悲伤', value: 'sad', emoji: '😢', color: '#42A5F5' },
  { label: '平静', value: 'calm', emoji: '😌', color: '#66BB6A' },
  { label: '兴奋', value: 'excited', emoji: '🤩', color: '#FFA726' },
  { label: '疲惫', value: 'tired', emoji: '😫', color: '#9575CD' },
  { label: '孤独', value: 'lonely', emoji: '😔', color: '#78909C' }
]

// 常用表情
export const COMMON_EMOJIS = [
  '😊', '😃', '😄', '😁', '😆',
  '😅', '🤣', '😂', '🙂', '😉',
  '😌', '😍', '🥰', '😘', '😗',
  '😙', '😚', '😋', '😛', '😝',
  '😜', '🤪', '🤨', '🧐', '🤓',
  '😎', '🤩', '🥳', '😏', '😒',
  '😞', '😔', '😟', '😕', '🙁',
  '☹️', '😣', '😖', '😫', '😩',
  '🥺', '😢', '😭', '😤', '😠',
  '😡', '🤬', '🤯', '😳', '🥵',
  '🥶', '😱', '😨', '😰', '😥',
  '😓', '🤗', '🤔', '🤭', '🤫',
  '🤥', '😶', '😐', '😑', '😬',
  '🙄', '😯', '😦', '😧', '😮',
  '😲', '🥱', '😴', '🤤', '😪'
]

/**
 * 根据情绪类型获取配置
 */
export function getEmotionConfig(emotionType) {
  return EMOTION_TYPES.find(item => item.value === emotionType) || EMOTION_TYPES[0]
}

/**
 * 分析情绪数据，计算各情绪占比
 */
export function analyzeEmotionRatio(records) {
  if (!records || records.length === 0) {
    return []
  }

  const emotionCount = {}
  records.forEach(record => {
    const type = record.emotionType
    emotionCount[type] = (emotionCount[type] || 0) + 1
  })

  const total = records.length
  return Object.keys(emotionCount).map(type => {
    const config = getEmotionConfig(type)
    return {
      name: config.label,
      value: emotionCount[type],
      percentage: ((emotionCount[type] / total) * 100).toFixed(1),
      color: config.color
    }
  }).sort((a, b) => b.value - a.value)
}

/**
 * 分析情绪趋势（按天统计）
 */
export function analyzeEmotionTrend(records, days = 7) {
  const result = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const nextDate = new Date(date)
    nextDate.setDate(nextDate.getDate() + 1)

    const dayRecords = records.filter(record => {
      const recordDate = new Date(record.createTime)
      return recordDate >= date && recordDate < nextDate
    })

    const emotionCount = {}
    dayRecords.forEach(record => {
      const type = record.emotionType
      emotionCount[type] = (emotionCount[type] || 0) + 1
    })

    result.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      timestamp: date.getTime(),
      count: dayRecords.length,
      emotions: emotionCount
    })
  }

  return result
}

/**
 * 提取高频触发词
 */
export function extractFrequentWords(records, topN = 5) {
  const wordCount = {}
  const stopWords = ['的', '了', '是', '在', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这']

  records.forEach(record => {
    if (!record.remark) return

    // 简单的分词（以空格、标点符号分割）
    const words = record.remark.split(/[\s,。!?、;:，。！？；：]+/)

    words.forEach(word => {
      word = word.trim()
      // 过滤停用词和短词
      if (word.length >= 2 && !stopWords.includes(word)) {
        wordCount[word] = (wordCount[word] || 0) + 1
      }
    })
  })

  return Object.keys(wordCount)
    .map(word => ({
      word,
      count: wordCount[word]
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN)
}

/**
 * 根据情绪分析推荐工具
 */
export function recommendTools(emotionRatio) {
  if (!emotionRatio || emotionRatio.length === 0) {
    return null
  }

  // 找出占比最高的负面情绪
  const topEmotion = emotionRatio[0]

  const recommendations = {
    'anxious': {
      tool: 'breathing',
      title: '呼吸训练',
      reason: '你最近焦虑较多，试试呼吸训练来放松身心'
    },
    'angry': {
      tool: 'writing',
      title: '正念书写',
      reason: '你最近愤怒情绪较多，通过书写释放情绪'
    },
    'sad': {
      tool: 'gratitude',
      title: '感恩日记',
      reason: '你最近悲伤较多，记录感恩的事情来提升心情'
    },
    'tired': {
      tool: 'breathing',
      title: '呼吸训练',
      reason: '你最近比较疲惫，呼吸训练可以帮助恢复精力'
    },
    'lonely': {
      tool: 'gratitude',
      title: '感恩日记',
      reason: '你最近感到孤独，记录美好的人和事'
    }
  }

  return recommendations[topEmotion.name] || null
}

export default {
  EMOTION_TYPES,
  COMMON_EMOJIS,
  getEmotionConfig,
  analyzeEmotionRatio,
  analyzeEmotionTrend,
  extractFrequentWords,
  recommendTools
}
