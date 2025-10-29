import { defineStore } from 'pinia'
import {
  saveEmotionRecord,
  getEmotionRecords,
  getRecentRecords,
  clearEmotionRecords,
  getUserInfo,
  saveUserInfo
} from '@/utils/storage'
import {
  analyzeEmotionRatio,
  analyzeEmotionTrend,
  extractFrequentWords,
  recommendTools
} from '@/utils/emotion'

export const useEmotionStore = defineStore('emotion', {
  state: () => ({
    records: [],
    userInfo: {
      nickname: ''
    },
    currentAnalysis: null
  }),

  getters: {
    // 获取最近7天的记录
    recentRecords: (state) => {
      return getRecentRecords(7)
    },

    // 获取记录总数
    totalCount: (state) => {
      return state.records.length
    },

    // 获取今日记录数
    todayCount: (state) => {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const tomorrow = new Date(today)
      tomorrow.setDate(tomorrow.getDate() + 1)

      return state.records.filter(record => {
        const recordDate = new Date(record.createTime)
        return recordDate >= today && recordDate < tomorrow
      }).length
    }
  },

  actions: {
    // 初始化数据
    init() {
      this.records = getEmotionRecords()
      this.userInfo = getUserInfo()
    },

    // 添加情绪记录
    addRecord(record) {
      const success = saveEmotionRecord(record)
      if (success) {
        this.records = getEmotionRecords()
      }
      return success
    },

    // 清空所有记录
    clearAllRecords() {
      const success = clearEmotionRecords()
      if (success) {
        this.records = []
      }
      return success
    },

    // 更新用户信息
    updateUserInfo(info) {
      this.userInfo = { ...this.userInfo, ...info }
      saveUserInfo(this.userInfo)
    },

    // 生成分析报告
    generateAnalysis() {
      const recentRecords = this.recentRecords

      if (recentRecords.length === 0) {
        this.currentAnalysis = null
        return null
      }

      const emotionRatio = analyzeEmotionRatio(recentRecords)
      const emotionTrend = analyzeEmotionTrend(recentRecords, 7)
      const frequentWords = extractFrequentWords(recentRecords, 5)
      const recommendation = recommendTools(emotionRatio)

      this.currentAnalysis = {
        emotionRatio,
        emotionTrend,
        frequentWords,
        recommendation,
        recordCount: recentRecords.length,
        dateRange: '最近7天'
      }

      return this.currentAnalysis
    }
  }
})
