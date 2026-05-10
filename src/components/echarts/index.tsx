import { useEffect, useRef } from 'react'
import echarts from '@/utils/echarts'
import type { EChartsOption } from 'echarts'

// 定义传递过来的类型
interface Props {
  option: EChartsOption
  style?: React.CSSProperties
}

export default function EChartsBase({ option, style = { width: '100%', height: 300 } }: Props) {
  const domRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    if (!domRef.current) return

    // 销毁旧实例
    if (chartRef.current) {
      chartRef.current.dispose()
      chartRef.current = null // 关键：销毁后把引用置为 null
    }

    // 初始化新实例
    const chart = echarts.init(domRef.current)
    chartRef.current = chart
    chart.setOption(option)

    // 响应式
    const resize = () => {
      // 关键：只有实例存在时才调用 resize
      if (chartRef.current) {
        chartRef.current.resize()
      }
    }
    window.addEventListener('resize', resize)

    // 清理函数
    return () => {
      window.removeEventListener('resize', resize)
      if (chartRef.current) {
        chartRef.current.dispose()
        chartRef.current = null // 关键：销毁后置为 null
      }
    }
  }, [option])

  return <div ref={domRef} style={style} />
}
