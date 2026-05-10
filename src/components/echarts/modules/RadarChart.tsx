import EChartsBase from '..'
import type { EChartsOption } from 'echarts'

export default function RadarChart() {
  const option: EChartsOption = {
    radar: {
      indicator: [
        { name: '访问速度', max: 100 },
        { name: '稳定性', max: 100 },
        { name: '安全性', max: 100 },
        { name: '用户体验', max: 100 }
      ]
    },
    series: [
      {
        type: 'radar',
        data: [{ value: [80, 90, 85, 95], name: '系统评分' }]
      }
    ]
  }

  return <EChartsBase option={option} />
}
