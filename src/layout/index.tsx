import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Button } from 'antd'
import { HomeOutlined } from '@ant-design/icons'

const { Header, Content, Sider } = Layout

const items = [
  {
    key: '/',
    icon: <HomeOutlined />,
    label: '首页'
  }
]

const AppLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const navProfile = () => {
    navigate('/user/profile')
  }
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <h2 style={{ margin: 0 }}>我的 React 项目</h2>
        <Button onClick={navProfile}>个人中心</Button>
      </Header>
      <Layout style={{ paddingTop: '2px' }}>
        <Sider width={200} theme="light">
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={items}
            onClick={({ key }) => navigate(key)}
            style={{ height: '100%', borderRight: 0 }}
          />
        </Sider>
        <Layout style={{ paddingLeft: '2px' }}>
          <Content style={{ background: '#fff', padding: 24, margin: 0, minHeight: 280 }}>
            {/* 子页面的内容会渲染在这里 */}
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default AppLayout
