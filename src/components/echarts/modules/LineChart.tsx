import EChartsBase from '..'
import type { EChartsOption } from 'echarts'

export default function LineChart() {
  const option: EChartsOption = {
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [120, 200, 150, 300, 320, 300, 400],
        type: 'line',
        smooth: true
      }
    ]
  }

  return <EChartsBase option={option} />
}
