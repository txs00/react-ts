// 引入核心（必须）
import * as echarts from 'echarts/core'

// 引入你用到的图表
import { LineChart, BarChart, PieChart, RadarChart } from 'echarts/charts'

// 引入你用到的组件
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'

// 渲染器（必须）
import { CanvasRenderer } from 'echarts/renderers'

// 注册
echarts.use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  LineChart,
  BarChart,
  PieChart,
  RadarChart,
  CanvasRenderer
])

export default echarts
