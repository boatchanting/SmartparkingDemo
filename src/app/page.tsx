'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Car, MapPin, Clock, TrendingUp, AlertCircle, Navigation, BarChart3, Activity } from 'lucide-react'

export default function SmartParkingPlatform() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('today')
  const [parkingData, setParkingData] = useState({
    totalSpots: 39,
    occupiedSpots: 19,
    availableSpots: 20,
    utilizationRate: 48.7,
    avgParkingDuration: 2.3,
    turnoverRate: 12.5,
    peakHours: [9, 10, 14, 15, 16]
  })

  const [vehicleFlow, setVehicleFlow] = useState({
    entered: 156,
    exited: 137,
    current: 19,
    rejected: 0
  })

  const [parkingDuration, setParkingDuration] = useState([
    { range: '0-30分钟', count: 45, percentage: 28.8 },
    { range: '30分钟-2小时', count: 67, percentage: 42.9 },
    { range: '2-4小时', count: 28, percentage: 18.0 },
    { range: '4小时以上', count: 16, percentage: 10.3 }
  ])

  const [smartRecommendations, setSmartRecommendations] = useState([
    {
      id: 1,
      type: 'short_term',
      title: '短时停车推荐区',
      description: '建议停放在A区（入口附近），适合30分钟-2小时停车',
      availableSpots: 8,
      walkingTime: '1分钟',
      priority: 'high'
    },
    {
      id: 2,
      type: 'long_term',
      title: '长时停车推荐区',
      description: '建议停放在C区（较远位置），适合4小时以上停车',
      availableSpots: 12,
      walkingTime: '3分钟',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'optimal',
      title: '最优平衡区',
      description: 'B区位置适中，适合2-4小时停车',
      availableSpots: 5,
      walkingTime: '2分钟',
      priority: 'high'
    }
  ])

  const hourlyData = [
    { hour: '8:00', occupied: 12, entered: 5, exited: 2 },
    { hour: '9:00', occupied: 18, entered: 12, exited: 6 },
    { hour: '10:00', occupied: 22, entered: 15, exited: 8 },
    { hour: '11:00', occupied: 20, entered: 8, exited: 10 },
    { hour: '12:00', occupied: 16, entered: 6, exited: 10 },
    { hour: '13:00', occupied: 14, entered: 4, exited: 6 },
    { hour: '14:00', occupied: 19, entered: 11, exited: 6 },
    { hour: '15:00', occupied: 23, entered: 14, exited: 10 },
    { hour: '16:00', occupied: 21, entered: 9, exited: 11 },
    { hour: '17:00', occupied: 17, entered: 7, exited: 11 },
    { hour: '18:00', occupied: 13, entered: 4, exited: 8 }
  ]

  const getParkingLevelColor = (rate: number) => {
    if (rate < 30) return 'text-green-600'
    if (rate < 60) return 'text-yellow-600'
    if (rate < 80) return 'text-orange-600'
    return 'text-red-600'
  }

  const getParkingLevelBg = (rate: number) => {
    if (rate < 30) return 'bg-green-100'
    if (rate < 60) return 'bg-yellow-100'
    if (rate < 80) return 'bg-orange-100'
    return 'bg-red-100'
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Car className="w-8 h-8 text-blue-600" />
                智慧停车展示平台
              </h1>
              <p className="text-gray-600 mt-2">上海汽车博览公园东门停车场 - 实时监控与智能引导</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-sm">
                <MapPin className="w-4 h-4 mr-1" />
                39个车位
              </Badge>
              <Badge variant="outline" className="text-sm">
                <Activity className="w-4 h-4 mr-1" />
                实时更新
              </Badge>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">实时占用率</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{parkingData.utilizationRate}%</div>
              <Progress value={parkingData.utilizationRate} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {parkingData.occupiedSpots}/{parkingData.totalSpots} 车位已占用
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">车辆流动</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{vehicleFlow.current}</div>
              <p className="text-xs text-muted-foreground">
                进入: {vehicleFlow.entered} | 离开: {vehicleFlow.exited}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均停车时长</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{parkingData.avgParkingDuration}小时</div>
              <p className="text-xs text-muted-foreground">
                周转率: {parkingData.turnoverRate}/天
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">可用车位</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{parkingData.availableSpots}</div>
              <p className="text-xs text-muted-foreground">
                空闲车位充足
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">实时概览</TabsTrigger>
            <TabsTrigger value="analysis">数据分析</TabsTrigger>
            <TabsTrigger value="guidance">智能引导</TabsTrigger>
            <TabsTrigger value="trends">趋势预测</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Parking Lot Visualization */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    停车场实时状态
                  </CardTitle>
                  <CardDescription>各区域车位占用情况</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* A区 - 入口附近 */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">A区（入口附近）</span>
                        <Badge variant="secondary">短时停车推荐</Badge>
                      </div>
                      <div className="grid grid-cols-13 gap-1">
                        {Array.from({ length: 13 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square rounded ${
                              i < 5 ? 'bg-red-500' : 'bg-green-500'
                            }`}
                            title={i < 5 ? '已占用' : '空闲'}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">空闲: 8/13</p>
                    </div>

                    {/* B区 - 中间位置 */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">B区（中间位置）</span>
                        <Badge variant="secondary">平衡推荐</Badge>
                      </div>
                      <div className="grid grid-cols-13 gap-1">
                        {Array.from({ length: 13 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square rounded ${
                              i < 8 ? 'bg-red-500' : 'bg-green-500'
                            }`}
                            title={i < 8 ? '已占用' : '空闲'}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">空闲: 5/13</p>
                    </div>

                    {/* C区 - 较远位置 */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">C区（较远位置）</span>
                        <Badge variant="secondary">长时停车推荐</Badge>
                      </div>
                      <div className="grid grid-cols-13 gap-1">
                        {Array.from({ length: 13 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square rounded ${
                              i < 1 ? 'bg-red-500' : 'bg-green-500'
                            }`}
                            title={i < 1 ? '已占用' : '空闲'}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">空闲: 12/13</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Hourly Flow */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    今日车流趋势
                  </CardTitle>
                  <CardDescription>各时段车辆进出情况</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {hourlyData.map((data, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <span className="text-sm w-12">{data.hour}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                              <div
                                className="absolute left-0 top-0 h-full bg-blue-500 rounded-full flex items-center justify-end pr-2"
                                style={{ width: `${(data.occupied / 39) * 100}%` }}
                              >
                                <span className="text-xs text-white font-medium">
                                  {data.occupied}
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-1 text-xs">
                              <span className="text-green-600">+{data.entered}</span>
                              <span className="text-red-600">-{data.exited}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Parking Duration Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>停车时长分布</CardTitle>
                  <CardDescription>不同停车时长的车辆分布情况</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {parkingDuration.map((duration, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{duration.range}</span>
                          <span>{duration.count}辆 ({duration.percentage}%)</span>
                        </div>
                        <Progress value={duration.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>洞察：</strong>大部分车辆停车时长在30分钟-2小时之间，建议优化短时停车区域配置。
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Peak Hours Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>高峰时段分析</CardTitle>
                  <CardDescription>识别停车高峰期和空闲期</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        <span className="font-medium text-red-800">高峰时段</span>
                      </div>
                      <p className="text-sm text-red-700">9:00-10:00, 14:00-16:00</p>
                      <p className="text-xs text-red-600 mt-1">
                        建议避开这些时段或预留充足时间
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-green-600" />
                        <span className="font-medium text-green-800">空闲时段</span>
                      </div>
                      <p className="text-sm text-green-700">12:00-13:00, 17:00后</p>
                      <p className="text-xs text-green-600 mt-1">
                        这些时段车位充足，推荐长时停车
                      </p>
                    </div>

                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-yellow-600" />
                        <span className="font-medium text-yellow-800">周转率分析</span>
                      </div>
                      <p className="text-sm text-yellow-700">日均周转率: {parkingData.turnoverRate}次/车位</p>
                      <p className="text-xs text-yellow-600 mt-1">
                        周转率较高，车位利用效率良好
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="guidance" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {smartRecommendations.map((rec) => (
                <Card key={rec.id} className={`relative ${
                  rec.priority === 'high' ? 'border-blue-200 bg-blue-50' : ''
                }`}>
                  {rec.priority === 'high' && (
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-blue-600">推荐</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Navigation className="w-5 h-5" />
                      {rec.title}
                    </CardTitle>
                    <CardDescription>{rec.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">可用车位</span>
                        <span className="font-medium text-green-600">{rec.availableSpots}个</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">步行时间</span>
                        <span className="font-medium">{rec.walkingTime}</span>
                      </div>
                      <Button className="w-full mt-4">
                        <Navigation className="w-4 h-4 mr-2" />
                        导航前往
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>智能引导策略</CardTitle>
                <CardDescription>基于数据分析的停车优化建议</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-green-700">长时停车策略</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                        <span>引导至C区（较远位置），减少入口拥堵</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                        <span>预留C区车位给预计停车4小时以上车辆</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                        <span>通过价格杠杆调节长时停车需求</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium text-blue-700">短时停车策略</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                        <span>优先分配A区（入口附近）给短时停车</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                        <span>设置快速通道，提高周转效率</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                        <span>实时监控，及时清理超时车辆</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>趋势预测与建议</CardTitle>
                <CardDescription>基于历史数据的未来趋势分析</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3 text-purple-700">明日预测</h4>
                    <div className="space-y-2 text-sm">
                      <p>预计高峰期: 9:00-11:00, 14:00-16:00</p>
                      <p>预计最高占用率: 65%</p>
                      <p>建议: 错峰出行或提前预约</p>
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3 text-orange-700">本周趋势</h4>
                    <div className="space-y-2 text-sm">
                      <p>工作日平均占用率: 45-55%</p>
                      <p>周末预计下降: 15-20%</p>
                      <p>建议: 周末可安排长时停车</p>
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3 text-green-700">优化建议</h4>
                    <div className="space-y-2 text-sm">
                      <p>增加预约系统提高效率</p>
                      <p>优化车位分配算法</p>
                      <p>考虑动态定价机制</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}