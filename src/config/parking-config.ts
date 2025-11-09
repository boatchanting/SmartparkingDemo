// 智慧停车平台配置文件
export const PARKING_CONFIG = {
  // 停车场基本信息
  parkingLot: {
    name: '上海汽车博览公园东门停车场',
    totalSpots: 39,
    zones: [
      {
        id: 'A',
        name: 'A区（入口附近）',
        totalSpots: 13,
        type: 'short_term',
        description: '短时停车推荐区',
        walkingTime: 1,
        priceMultiplier: 1.2
      },
      {
        id: 'B',
        name: 'B区（中间位置）',
        totalSpots: 13,
        type: 'optimal',
        description: '平衡推荐区',
        walkingTime: 2,
        priceMultiplier: 1.0
      },
      {
        id: 'C',
        name: 'C区（较远位置）',
        totalSpots: 13,
        type: 'long_term',
        description: '长时停车推荐区',
        walkingTime: 3,
        priceMultiplier: 0.8
      }
    ]
  },

  // 时间配置
  timeConfig: {
    peakHours: [9, 10, 14, 15, 16],
    offPeakHours: [12, 13, 17, 18],
    operatingHours: {
      start: 8,
      end: 18
    }
  },

  // 价格配置
  pricing: {
    baseRate: 10, // 基础价格（元/小时）
    peakMultiplier: 1.5,
    offPeakMultiplier: 0.7,
    weekendMultiplier: 0.8,
    durationThresholds: {
      shortTerm: 120, // 2小时
      mediumTerm: 240, // 4小时
      longTerm: 480 // 8小时
    }
  },

  // 数据更新配置
  dataUpdate: {
    refreshInterval: 30000, // 30秒更新一次
    historicalDataDays: 7,
    predictionHours: 24
  },

  // UI配置
  ui: {
    theme: 'light',
    language: 'zh-CN',
    animations: true,
    autoRefresh: true,
    chartColors: {
      primary: '#3b82f6',
      secondary: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#8b5cf6'
    }
  },

  // API配置
  api: {
    endpoints: {
      parkingData: '/api/parking-data',
      smartAnalysis: '/api/smart-analysis',
      predictions: '/api/smart-analysis?type=predictions',
      optimization: '/api/smart-analysis?type=optimization'
    },
    timeout: 10000,
    retryAttempts: 3
  },

  // 智能分析配置
  ai: {
    enabled: true,
    model: 'gpt-3.5-turbo',
    temperature: 0.3,
    maxTokens: 1000,
    features: {
      predictions: true,
      optimization: true,
      behaviorAnalysis: true,
      recommendations: true
    }
  },

  // 通知配置
  notifications: {
    enabled: true,
    types: {
      highOccupancy: true,
      systemAlerts: true,
      recommendations: true,
      updates: false
    },
    thresholds: {
      highOccupancy: 80,
      lowAvailability: 20
    }
  },

  // 导出配置
  export: {
    formats: ['json', 'csv', 'pdf'],
    autoExport: false,
    schedule: 'daily',
    retentionDays: 30
  }
}

// 工具函数
export const getParkingZoneById = (id: string) => {
  return PARKING_CONFIG.parkingLot.zones.find(zone => zone.id === id)
}

export const isPeakHour = (hour: number) => {
  return PARKING_CONFIG.timeConfig.peakHours.includes(hour)
}

export const calculatePrice = (duration: number, zoneId: string, hour: number) => {
  const zone = getParkingZoneById(zoneId)
  if (!zone) return 0

  let price = PARKING_CONFIG.pricing.baseRate
  price *= zone.priceMultiplier

  if (isPeakHour(hour)) {
    price *= PARKING_CONFIG.pricing.peakMultiplier
  } else if (PARKING_CONFIG.timeConfig.offPeakHours.includes(hour)) {
    price *= PARKING_CONFIG.pricing.offPeakMultiplier
  }

  return Math.round(price * (duration / 60) * 100) / 100
}

export const getRecommendedZone = (duration: number) => {
  if (duration <= PARKING_CONFIG.pricing.durationThresholds.shortTerm) {
    return getParkingZoneById('A')
  } else if (duration <= PARKING_CONFIG.pricing.durationThresholds.mediumTerm) {
    return getParkingZoneById('B')
  } else {
    return getParkingZoneById('C')
  }
}

export const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours > 0) {
    return `${hours}小时${mins > 0 ? mins + '分钟' : ''}`
  }
  return `${mins}分钟`
}

export const formatTime = (hour: number) => {
  return `${hour.toString().padStart(2, '0')}:00`
}

export const getOccupancyLevel = (rate: number) => {
  if (rate < 30) return { level: 'low', color: 'green', text: '空闲' }
  if (rate < 60) return { level: 'medium', color: 'yellow', text: '适中' }
  if (rate < 80) return { level: 'high', color: 'orange', text: '繁忙' }
  return { level: 'critical', color: 'red', text: '满载' }
}

export default PARKING_CONFIG