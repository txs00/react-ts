import { Spin } from 'antd'
import './index.less'

export default function Loading() {
  return (
    <div className="loading-default-container">
      <Spin size="large" description="页面加载中..." />
    </div>
  )
}
