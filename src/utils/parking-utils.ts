// 智慧停车平台工具函数

import { PARKING_CONFIG } from '@/config/parking-config'
import type { 
  ParkingData, 
  VehicleFlow, 
  ParkingZone, 
  SmartRecommendation,
  ParkingDuration,
  HourlyData,
  ApiResponse 
} from '@/types/parking-types'

// 数据格式化工具函数
export const formatNumber = (num: number, decimals: number = 1): string => {
  return num.toFixed(decimals)
}

export const formatPercentage = (num: number, decimals: number = 1): string => {
  return `${formatNumber(num, decimals)}%`
}

export const formatCurrency = (amount: number, currency: string = '¥'): string => {
  return `${currency}${formatNumber(amount, 2)}`
}

export const formatTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

export const formatDateTime = (date: Date | string): string => {
  return `${formatDate(date)} ${formatTime(date)}`
}

// 停车相关计算函数
export const calculateOccupancyRate = (occupied: number, total: number): number => {
  if (total === 0) return 0
  return Math.round((occupied / total) * 1000) / 10
}

export const calculateTurnoverRate = (totalVehicles: number, totalSpots: number, days: number = 1): number => {
  if (totalSpots === 0 || days === 0) return 0
  return Math.round((totalVehicles / totalSpots / days) * 100) / 100
}

export const calculateAvgDuration = (totalDuration: number, vehicleCount: number): number => {
  if (vehicleCount === 0) return 0
  return Math.round((totalDuration / vehicleCount) * 100) / 100
}

export const calculateRevenue = (duration: number, baseRate: number, multiplier: number = 1): number => {
  const hours = duration / 60
  return Math.round(hours * baseRate * multiplier * 100) / 100
}

// 时间相关工具函数
export const getCurrentHour = (): number => {
  return new Date().getHours()
}

export const isPeakHour = (hour: number): boolean => {
  return PARKING_CONFIG.timeConfig.peakHours.includes(hour)
}

export const isOffPeakHour = (hour: number): boolean => {
  return PARKING_CONFIG.timeConfig.offPeakHours.includes(hour)
}

export const isWeekend = (date: Date = new Date()): boolean => {
  const day = date.getDay()
  return day === 0 || day === 6
}

export const isOperatingHours = (hour: number): boolean => {
  const { start, end } = PARKING_CONFIG.timeConfig.operatingHours
  return hour >= start && hour <= end
}

export const getTimeSlot = (hour: number): string => {
  if (hour < 6) return '凌晨'
  if (hour < 12) return '上午'
  if (hour < 14) return '中午'
  if (hour < 18) return '下午'
  return '晚上'
}

// 停车区域相关工具函数
export const findParkingZone = (zoneId: string, zones: ParkingZone[]): ParkingZone | undefined => {
  return zones.find(zone => zone.id === zoneId)
}

export const getAvailableZones = (zones: ParkingZone[]): ParkingZone[] => {
  return zones.filter(zone => zone.availableSpots > 0)
}

export const getZonesByType = (zones: ParkingZone[], type: string): ParkingZone[] => {
  return zones.filter(zone => zone.type === type)
}

export const getBestZoneForDuration = (duration: number, zones: ParkingZone[]): ParkingZone | undefined => {
  const availableZones = getAvailableZones(zones)
  
  if (duration <= 120) { // 2小时内
    return findParkingZone('A', availableZones) || 
           getZonesByType(availableZones, 'short_term')[0]
  } else if (duration <= 240) { // 4小时内
    return findParkingZone('B', availableZones) || 
           getZonesByType(availableZones, 'optimal')[0]
  } else { // 4小时以上
    return findParkingZone('C', availableZones) || 
           getZonesByType(availableZones, 'long_term')[0]
  }
}

// 数据验证工具函数
export const validateParkingData = (data: any): data is ParkingData => {
  return (
    typeof data === 'object' &&
    typeof data.totalSpots === 'number' &&
    typeof data.occupiedSpots === 'number' &&
    typeof data.availableSpots === 'number' &&
    typeof data.utilizationRate === 'number' &&
    typeof data.avgParkingDuration === 'number' &&
    typeof data.turnoverRate === 'number' &&
    Array.isArray(data.peakHours)
  )
}

export const validateVehicleFlow = (data: any): data is VehicleFlow => {
  return (
    typeof data === 'object' &&
    typeof data.entered === 'number' &&
    typeof data.exited === 'number' &&
    typeof data.current === 'number' &&
    typeof data.rejected === 'number'
  )
}

// 状态判断工具函数
export const getOccupancyLevel = (rate: number): {
  level: 'low' | 'medium' | 'high' | 'critical'
  color: string
  text: string
  bgColor: string
} => {
  if (rate < 30) {
    return {
      level: 'low',
      color: 'text-green-600',
      text: '空闲',
      bgColor: 'bg-green-100'
    }
  } else if (rate < 60) {
    return {
      level: 'medium',
      color: 'text-yellow-600',
      text: '适中',
      bgColor: 'bg-yellow-100'
    }
  } else if (rate < 80) {
    return {
      level: 'high',
      color: 'text-orange-600',
      text: '繁忙',
      bgColor: 'bg-orange-100'
    }
  } else {
    return {
      level: 'critical',
      color: 'text-red-600',
      text: '满载',
      bgColor: 'bg-red-100'
    }
  }
}

export const getSystemStatus = (lastUpdate: Date): {
  status: 'online' | 'stale' | 'offline'
  color: string
  text: string
} => {
  const now = new Date()
  const diffMinutes = (now.getTime() - lastUpdate.getTime()) / (1000 * 60)
  
  if (diffMinutes < 5) {
    return {
      status: 'online',
      color: 'text-green-600',
      text: '在线'
    }
  } else if (diffMinutes < 30) {
    return {
      status: 'stale',
      color: 'text-yellow-600',
      text: '数据延迟'
    }
  } else {
    return {
      status: 'offline',
      color: 'text-red-600',
      text: '离线'
    }
  }
}

// 数据转换工具函数
export const transformHourlyData = (data: HourlyData[]): Array<{
  hour: string
  occupancy: number
  rate: number
  flow: number
}> => {
  return data.map(item => ({
    hour: item.hour,
    occupancy: item.occupied,
    rate: calculateOccupancyRate(item.occupied, 39), // 假设总车位为39
    flow: item.entered - item.exited
  }))
}

export const transformDurationData = (data: ParkingDuration[]): Array<{
  range: string
  count: number
  percentage: number
  angle: number
}> => {
  return data.map(item => ({
    ...item,
    angle: (item.percentage / 100) * 360
  }))
}

// 搜索和过滤工具函数
export const searchParkingZones = (zones: ParkingZone[], query: string): ParkingZone[] => {
  if (!query.trim()) return zones
  
  const lowerQuery = query.toLowerCase()
  return zones.filter(zone => 
    zone.name.toLowerCase().includes(lowerQuery) ||
    zone.description.toLowerCase().includes(lowerQuery) ||
    zone.id.toLowerCase().includes(lowerQuery)
  )
}

export const filterByAvailability = (zones: ParkingZone[], minSpots: number = 1): ParkingZone[] => {
  return zones.filter(zone => zone.availableSpots >= minSpots)
}

export const sortByAvailability = (zones: ParkingZone[]): ParkingZone[] => {
  return [...zones].sort((a, b) => b.availableSpots - a.availableSpots)
}

export const sortByWalkingTime = (zones: ParkingZone[]): ParkingZone[] => {
  return [...zones].sort((a, b) => (a.walkingTime || 0) - (b.walkingTime || 0))
}

// 本地存储工具函数
export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error('Failed to load from localStorage:', error)
    return defaultValue
  }
}

export const removeFromLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to remove from localStorage:', error)
  }
}

// 防抖和节流工具函数
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void => {
  let timeoutId: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void => {
  let lastCall = 0
  return (...args: Parameters<T>) => {
    const now = new Date().getTime()
    if (now - lastCall < delay) {
      return
    }
    lastCall = now
    return func(...args)
  }
}

// 错误处理工具函数
export const handleApiError = (error: any): string => {
  if (error.response) {
    return error.response.data?.error || error.response.statusText || '服务器错误'
  } else if (error.request) {
    return '网络连接错误'
  } else {
    return error.message || '未知错误'
  }
}

export const createApiResponse = <T>(
  data?: T,
  error?: string,
  timestamp?: string
): ApiResponse<T> => {
  return {
    data,
    error,
    timestamp: timestamp || new Date().toISOString()
  }
}

// 数组工具函数
export const chunk = <T>(array: T[], size: number): T[][] => {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

export const unique = <T>(array: T[]): T[] => {
  return [...new Set(array)]
}

export const groupBy = <T, K extends keyof any>(
  array: T[],
  key: (item: T) => K
): Record<K, T[]> => {
  return array.reduce((groups, item) => {
    const groupKey = key(item)
    groups[groupKey] = groups[groupKey] || []
    groups[groupKey].push(item)
    return groups
  }, {} as Record<K, T[]>)
}

// 颜色工具函数
export const getZoneColor = (zoneType: string): string => {
  const colors = {
    short_term: '#3b82f6', // blue
    long_term: '#10b981', // green
    optimal: '#f59e0b', // yellow
    medium_term: '#8b5cf6' // purple
  }
  return colors[zoneType as keyof typeof colors] || '#6b7280'
}

export const getOccupancyColor = (rate: number): string => {
  if (rate < 30) return '#10b981' // green
  if (rate < 60) return '#f59e0b' // yellow
  if (rate < 80) return '#f97316' // orange
  return '#ef4444' // red
}