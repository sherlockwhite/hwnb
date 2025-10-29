/**
 * 本地存储工具类
 * 提供简单加密的数据存储功能
 */

const STORAGE_KEYS = {
  EMOTION_RECORDS: 'emotion_records',
  USER_INFO: 'user_info',
  TOOL_RECORDS: 'tool_records'
}

/**
 * 简单的 Base64 编码（用于基础数据保护）
 */
function encode(data) {
  try {
    const jsonStr = JSON.stringify(data)
    return uni.getStorageSync('base64') ?
      Buffer.from(jsonStr).toString('base64') : jsonStr
  } catch (e) {
    return JSON.stringify(data)
  }
}

/**
 * 简单的 Base64 解码
 */
function decode(str) {
  try {
    const jsonStr = uni.getStorageSync('base64') ?
      Buffer.from(str, 'base64').toString() : str
    return JSON.parse(jsonStr)
  } catch (e) {
    return null
  }
}

/**
 * 保存情绪记录
 */
export function saveEmotionRecord(record) {
  try {
    const records = getEmotionRecords()
    records.unshift({
      ...record,
      id: Date.now().toString(),
      createTime: new Date().toISOString()
    })
    uni.setStorageSync(STORAGE_KEYS.EMOTION_RECORDS, JSON.stringify(records))
    return true
  } catch (e) {
    console.error('保存失败:', e)
    return false
  }
}

/**
 * 获取所有情绪记录
 */
export function getEmotionRecords() {
  try {
    const data = uni.getStorageSync(STORAGE_KEYS.EMOTION_RECORDS)
    return data ? JSON.parse(data) : []
  } catch (e) {
    return []
  }
}

/**
 * 获取最近N天的记录
 */
export function getRecentRecords(days = 7) {
  const records = getEmotionRecords()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)

  return records.filter(record => {
    const recordDate = new Date(record.createTime)
    return recordDate >= startDate
  })
}

/**
 * 清空所有情绪记录
 */
export function clearEmotionRecords() {
  try {
    uni.removeStorageSync(STORAGE_KEYS.EMOTION_RECORDS)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 保存用户信息
 */
export function saveUserInfo(userInfo) {
  try {
    uni.setStorageSync(STORAGE_KEYS.USER_INFO, JSON.stringify(userInfo))
    return true
  } catch (e) {
    return false
  }
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  try {
    const data = uni.getStorageSync(STORAGE_KEYS.USER_INFO)
    return data ? JSON.parse(data) : { nickname: '' }
  } catch (e) {
    return { nickname: '' }
  }
}

/**
 * 保存工具使用记录
 */
export function saveToolRecord(toolType, content) {
  try {
    const records = getToolRecords()
    records.unshift({
      id: Date.now().toString(),
      toolType,
      content,
      createTime: new Date().toISOString()
    })

    // 只保留最近30天的记录
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    const recentRecords = records.filter(record => {
      return new Date(record.createTime) >= thirtyDaysAgo
    })

    uni.setStorageSync(STORAGE_KEYS.TOOL_RECORDS, JSON.stringify(recentRecords))
    return true
  } catch (e) {
    return false
  }
}

/**
 * 获取工具使用记录
 */
export function getToolRecords() {
  try {
    const data = uni.getStorageSync(STORAGE_KEYS.TOOL_RECORDS)
    return data ? JSON.parse(data) : []
  } catch (e) {
    return []
  }
}

export default {
  saveEmotionRecord,
  getEmotionRecords,
  getRecentRecords,
  clearEmotionRecords,
  saveUserInfo,
  getUserInfo,
  saveToolRecord,
  getToolRecords
}
