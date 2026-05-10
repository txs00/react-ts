import { Button, Form, Input, message, Spin } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import http from '@/utils/request'
import { login } from '@/store/slices/userSlice'
import { useAppDispatch } from '@/store'
import { useNavigate, useLocation } from 'react-router-dom'

type LoginProps = {
  loading: boolean
  onSetLoading: (value: boolean) => void
}
const LoginPage = ({ loading, onSetLoading }: LoginProps) => {
  const location = useLocation()
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const submitLogin = async (values: any) => {
    onSetLoading(true)
    try {
      const res = await http.post('/user/login', values)
      if (res.code == 200) {
        dispatch(login(res.data))
        message.success(`登录成功，欢迎回来${res.data.username}`)
        // 这里获取到从哪个页面跳转到登录页，没有就跳转到首页
        const fromPath = location.state?.from?.pathname || '/'
        navigate(fromPath, { replace: true })
      }
    } finally {
      onSetLoading(false)
    }
  }

  return (
    <Spin spinning={loading}>
      <Form
        disabled={loading}
        form={form}
        onFinish={submitLogin}
        layout="vertical"
        autoComplete="off"
      >
        <Form.Item
          name="username"
          label="用户名"
          rules={[{ required: true, message: '请输入用户名' }]}
          initialValue="admin"
        >
          <Input placeholder="用户名" prefix={<UserOutlined />} size="large" />
        </Form.Item>

        <Form.Item
          name="password"
          label="密码"
          initialValue="123456"
          rules={[{ required: true, message: '请输入密码' }]}
        >
          <Input.Password placeholder="密码" prefix={<LockOutlined />} size="large" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" size="large" block>
            登录
          </Button>
        </Form.Item>
      </Form>
    </Spin>
  )
}

export default LoginPage
