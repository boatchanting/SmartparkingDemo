// 智慧停车平台类型定义

// 停车场基础数据类型
export interface ParkingData {
  totalSpots: number
  occupiedSpots: number
  availableSpots: number
  utilizationRate: number
  avgParkingDuration: number
  turnoverRate: number
  peakHours: number[]
}

// 车辆流动数据类型
export interface VehicleFlow {
  entered: number
  exited: number
  current: number
  rejected: number
}

// 停车时长分布类型
export interface ParkingDuration {
  range: string
  count: number
  percentage: number
}

// 小时数据类型
export interface HourlyData {
  hour: string
  occupied: number
  entered: number
  exited: number
}

// 停车区域类型
export interface ParkingZone {
  id: string
  name: string
  totalSpots: number
  occupiedSpots: number
  availableSpots: number
  type: 'short_term' | 'medium_term' | 'long_term' | 'optimal'
  description: string
  walkingTime?: number
  priceMultiplier?: number
}

// 智能推荐类型
export interface SmartRecommendation {
  id: number
  type: 'short_term' | 'long_term' | 'optimal'
  title: string
  description: string
  availableSpots: number
  walkingTime: string
  priority: 'high' | 'medium' | 'low'
  zoneId?: string
}

// 历史数据类型
export interface HistoricalData {
  daily: DailyData[]
  hourly: HourlyData[]
}

export interface DailyData {
  date: string
  avgOccupancy: number
  peakOccupancy: number
  totalVehicles: number
}

// 停车模式类型
export interface ParkingPatterns {
  shortTerm: {
    peakHours: number[]
    avgDuration: number
    preferredZones: string[]
    turnoverRate: number
  }
  longTerm: {
    peakHours: number[]
    avgDuration: number
    preferredZones: string[]
    turnoverRate: number
  }
  weekend: {
    avgOccupancy: number
    peakHours: number[]
    avgDuration: number
    turnoverRate: number
  }
}

// 预测数据类型
export interface PredictionData {
  hourlyPredictions: HourlyPrediction[]
  peakHours: string[]
  recommendations: string[]
  aiInsights?: string
}

export interface HourlyPrediction {
  hour: string
  predictedOccupancy: number
  confidence: number
}

// 优化建议类型
export interface OptimizationRecommendations {
  allocationStrategy: AllocationStrategy
  dynamicPricing: DynamicPricing
  userExperience: string[]
  operationalEfficiency: string[]
  aiInsights?: string
}

export interface AllocationStrategy {
  shortTerm: {
    zones: string[]
    maxDuration: number
    priceMultiplier?: number
    priority?: string
  }
  mediumTerm: {
    zones: string[]
    maxDuration: number
    priceMultiplier?: number
    priority?: string
  }
  longTerm: {
    zones: string[]
    maxDuration: number
    priceMultiplier?: number
    priority?: string
  }
}

export interface DynamicPricing {
  peakHours: {
    multiplier: number
    hours: number[]
  }
  offPeakHours: {
    multiplier: number
    hours: number[]
  }
  weekendPricing: {
    multiplier: number
  }
}

// 停车行为分析类型
export interface BehaviorAnalysis {
  behaviorPatterns: {
    peakHours: number[]
    avgDuration: number
    turnoverRate: number
    zonePreferences: Record<string, number>
  }
  insights: string[]
}

// 占用率预测类型
export interface OccupancyPrediction {
  predictions: Prediction[]
  recommendations: string[]
}

export interface Prediction {
  time: string
  occupancy: number
  confidence: number
}

// 车位分配优化类型
export interface AllocationOptimization {
  optimizedAllocation: Record<string, Record<string, number>>
  expectedImprovement: {
    utilizationRate: string
    userSatisfaction: string
    turnoverRate: string
  }
}

// API响应类型
export interface ApiResponse<T = any> {
  data?: T
  error?: string
  timestamp: string
}

// 预约请求类型
export interface ReservationRequest {
  zoneId: string
  duration: number
  vehicleInfo?: VehicleInfo
  contactInfo?: ContactInfo
}

export interface VehicleInfo {
  licensePlate: string
  vehicleType: string
  color?: string
  brand?: string
}

export interface ContactInfo {
  name: string
  phone: string
  email?: string
}

// 预约响应类型
export interface ReservationResponse {
  success: boolean
  reservationId?: string
  zoneId?: string
  estimatedDuration?: number
  error?: string
  timestamp: string
}

// 通知类型
export interface Notification {
  id: string
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  timestamp: string
  read: boolean
}

// 系统状态类型
export interface SystemStatus {
  status: 'online' | 'offline' | 'maintenance'
  lastUpdate: string
  activeConnections: number
  dataFreshness: 'fresh' | 'stale' | 'outdated'
  errors: string[]
}

// 导出数据类型
export interface ExportData {
  format: 'json' | 'csv' | 'pdf'
  dateRange: {
    start: string
    end: string
  }
  data: any
  metadata: {
    generatedAt: string
    source: string
    version: string
  }
}

// 图表数据类型
export interface ChartData {
  labels: string[]
  datasets: ChartDataset[]
}

export interface ChartDataset {
  label: string
  data: number[]
  backgroundColor?: string | string[]
  borderColor?: string | string[]
  borderWidth?: number
}

// 统计数据类型
export interface Statistics {
  totalVehicles: number
  avgOccupancy: number
  peakOccupancy: number
  revenue: number
  satisfaction: number
  efficiency: number
}

// 过滤器类型
export interface DataFilter {
  dateRange?: {
    start: Date
    end: Date
  }
  zones?: string[]
  vehicleTypes?: string[]
  timeRange?: {
    start: string
    end: string
  }
}

// 排序类型
export interface SortOption {
  field: string
  direction: 'asc' | 'desc'
}

// 分页类型
export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

// 表格数据类型
export interface TableData<T = any> {
  data: T[]
  pagination: Pagination
  filters: DataFilter
  sort: SortOption
}