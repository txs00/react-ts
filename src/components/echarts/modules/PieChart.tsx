import EChartsBase from '..'
import type { EChartsOption } from 'echarts'

export default function PieChart() {
  const option: EChartsOption = {
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        data: [
          { value: 1048, name: 'PC端' },
          { value: 735, name: '移动端' },
          { value: 580, name: '小程序' }
        ]
      }
    ]
  }

  return <EChartsBase option={option} />
}
