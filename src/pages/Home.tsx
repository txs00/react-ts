import { Row, Col, Card, Statistic, Typography } from 'antd'
import { UserOutlined, FileTextOutlined, TeamOutlined, EyeOutlined } from '@ant-design/icons'
import { useSelector } from 'react-redux'
import LineChart from '@/components/echarts/modules/LineChart'
import BarChart from '@/components/echarts/modules/BarChart'
import PieChart from '@/components/echarts/modules/PieChart'
import RadarChart from '@/components/echarts/modules/RadarChart'
const { Title } = Typography

export default function Home() {
  const { userInfo } = useSelector((state: any) => state.user)

  return (
    <div style={{ padding: '8px' }}>
      {/* 第一行：统计卡片 */}
      <div style={{ padding: 8 }}>
        {/* 欢迎标题 */}
        <Title level={3} style={{ marginBottom: 24 }}>
          欢迎回来，{userInfo?.username || 'admin'}！👋
        </Title>

        {/* 统计卡片 */}
        <Row gutter={[16, 16]}>
          {/* 用户总数 */}
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable>
              <Statistic
                title="用户总数"
                value={12580}
                prefix={<UserOutlined style={{ color: '#1890ff' }} />}
                suffix="人"
                styles={{ content: { color: '#1890ff' } }}
              />
            </Card>
          </Col>

          {/* 文章总数 */}
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable>
              <Statistic
                title="文章总数"
                value={3280}
                prefix={<FileTextOutlined style={{ color: '#52c41a' }} />}
                suffix="篇"
                styles={{ content: { color: '#52c41a' } }}
              />
            </Card>
          </Col>

          {/* 团队成员 */}
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable>
              <Statistic
                title="团队成员"
                value={16}
                prefix={<TeamOutlined style={{ color: '#722ed1' }} />}
                suffix="人"
                styles={{ content: { color: '#722ed1' } }}
              />
            </Card>
          </Col>

          {/* 今日访问 */}
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable>
              <Statistic
                title="今日访问"
                value={986}
                prefix={<EyeOutlined style={{ color: '#eb2f96' }} />}
                suffix="次"
                styles={{ content: { color: '#eb2f96' } }}
              />
            </Card>
          </Col>
        </Row>
      </div>

      {/* 第二行：左侧图表 + 右侧个人信息 */}
      <Row gutter={16}>
        <Col span={18}>
          <Card hoverable title="数据可视化中心">
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <LineChart />
              </Col>
              <Col span={12}>
                <BarChart />
              </Col>
              <Col span={12}>
                <PieChart />
              </Col>
              <Col span={12}>
                <RadarChart />
              </Col>
            </Row>
          </Card>
        </Col>

        {/* 右侧个人信息 */}
        <Col span={6}>
          <Card hoverable title="个人信息" style={{ minHeight: 600 }}>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 50 }}>👤</div>
              <Title level={5} style={{ margin: '10px 0' }}>
                {userInfo?.username || '管理员'}
              </Title>
              <p>{userInfo?.email || 'admin@111.com'}</p>
            </div>

            <p>角色：超级管理员</p>
            <p>状态：已登录</p>
            <p>系统：运行正常</p>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
