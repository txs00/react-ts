import { logout } from '@/store/slices/userSlice'
import { LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { Avatar, Button, Card, Divider, Space, Typography } from 'antd'
import { useDispatch, useSelector } from 'react-redux'

const { Title } = Typography

export default function Profile() {
  const dispatch = useDispatch()
  const { userInfo } = useSelector((state: any) => state.user)
  console.log(userInfo)

  return (
    <Card style={{ maxWidth: 800, margin: '0 auto' }}>
      <Title level={3}>个人信息管理</Title>
      <Divider />

      {/* 头像 + 基础信息 */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <Avatar size={100} icon={<UserOutlined />} style={{ marginBottom: 16 }} />
        <Title level={4} style={{ margin: 0 }}>
          {userInfo?.username || '管理员'}
        </Title>
        <p style={{ color: '#666', margin: '8px 0 0' }}>{userInfo?.email || 'admin@111.com'}</p>
      </div>

      <Divider orientation="horizontal">危险操作</Divider>

      {/* 退出登录按钮 */}
      <Space style={{ width: '100%', justifyContent: 'center' }}>
        <Button danger size="large" icon={<LogoutOutlined />} onClick={() => dispatch(logout())}>
          退出登录
        </Button>
      </Space>
    </Card>
  )
}
