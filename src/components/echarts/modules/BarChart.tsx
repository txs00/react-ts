import EChartsBase from '..'
import type { EChartsOption } from 'echarts'

export default function BarChart() {
  const option: EChartsOption = {
    xAxis: {
      type: 'category',
      data: ['用户', '文章', '评论', '订单', '日志']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [800, 600, 400, 380, 250],
        type: 'bar'
      }
    ]
  }

  return <EChartsBase option={option} />
}
