import { NextRequest, NextResponse } from 'next/server'

// 模拟停车场数据
const parkingData = {
  totalSpots: 39,
  occupiedSpots: 19,
  availableSpots: 20,
  utilizationRate: 48.7,
  avgParkingDuration: 2.3,
  turnoverRate: 12.5,
  peakHours: [9, 10, 14, 15, 16]
}

const vehicleFlow = {
  entered: 156,
  exited: 137,
  current: 19,
  rejected: 0
}

const parkingDuration = [
  { range: '0-30分钟', count: 45, percentage: 28.8 },
  { range: '30分钟-2小时', count: 67, percentage: 42.9 },
  { range: '2-4小时', count: 28, percentage: 18.0 },
  { range: '4小时以上', count: 16, percentage: 10.3 }
]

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

const parkingZones = [
  {
    id: 'A',
    name: 'A区（入口附近）',
    totalSpots: 13,
    occupiedSpots: 5,
    availableSpots: 8,
    type: 'short_term',
    description: '短时停车推荐区'
  },
  {
    id: 'B',
    name: 'B区（中间位置）',
    totalSpots: 13,
    occupiedSpots: 8,
    availableSpots: 5,
    type: 'optimal',
    description: '平衡推荐区'
  },
  {
    id: 'C',
    name: 'C区（较远位置）',
    totalSpots: 13,
    occupiedSpots: 1,
    availableSpots: 12,
    type: 'long_term',
    description: '长时停车推荐区'
  }
]

const smartRecommendations = [
  {
    id: 1,
    type: 'short_term',
    title: '短时停车推荐区',
    description: '建议停放在A区（入口附近），适合30分钟-2小时停车',
    availableSpots: 8,
    walkingTime: '1分钟',
    priority: 'high',
    zoneId: 'A'
  },
  {
    id: 2,
    type: 'long_term',
    title: '长时停车推荐区',
    description: '建议停放在C区（较远位置），适合4小时以上停车',
    availableSpots: 12,
    walkingTime: '3分钟',
    priority: 'medium',
    zoneId: 'C'
  },
  {
    id: 3,
    type: 'optimal',
    title: '最优平衡区',
    description: 'B区位置适中，适合2-4小时停车',
    availableSpots: 5,
    walkingTime: '2分钟',
    priority: 'high',
    zoneId: 'B'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    
    switch (type) {
      case 'overview':
        return NextResponse.json({
          parkingData,
          vehicleFlow,
          parkingZones,
          timestamp: new Date().toISOString()
        })
      
      case 'hourly':
        return NextResponse.json({
          hourlyData,
          timestamp: new Date().toISOString()
        })
      
      case 'duration':
        return NextResponse.json({
          parkingDuration,
          timestamp: new Date().toISOString()
        })
      
      case 'recommendations':
        return NextResponse.json({
          smartRecommendations,
          timestamp: new Date().toISOString()
        })
      
      default:
        return NextResponse.json({
          parkingData,
          vehicleFlow,
          parkingDuration,
          hourlyData,
          parkingZones,
          smartRecommendations,
          timestamp: new Date().toISOString()
        })
    }
  } catch (error) {
    console.error('Error fetching parking data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch parking data' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, data } = body
    
    switch (action) {
      case 'update_parking':
        // 模拟更新停车场数据
        const updatedParkingData = {
          ...parkingData,
          ...data,
          timestamp: new Date().toISOString()
        }
        return NextResponse.json(updatedParkingData)
      
      case 'reserve_spot':
        // 模拟预约车位
        const { zoneId, duration } = data
        const zone = parkingZones.find(z => z.id === zoneId)
        
        if (!zone || zone.availableSpots === 0) {
          return NextResponse.json(
            { error: 'No available spots in this zone' },
            { status: 400 }
          )
        }
        
        return NextResponse.json({
          success: true,
          reservationId: `RES-${Date.now()}`,
          zoneId,
          estimatedDuration: duration,
          timestamp: new Date().toISOString()
        })
      
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('Error processing parking request:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}