import { Button, Form, Input, message, Spin } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons'
import http from '@/utils/request'
type RegisterProps = {
  loading: boolean
  onUpdateLogin: (value: boolean) => void
  onSetLoading: (value: boolean) => void
}
const RegisterPage = ({ loading, onUpdateLogin, onSetLoading }: RegisterProps) => {
  const [form] = Form.useForm()
  const submitLogin = async (values: any) => {
    onSetLoading(true)
    try {
      const res = await http.post('/user/register', values)
      if (res.code == 200) {
        // 注册成功切换回登录页
        message.success('注册成功，请登录')
        onUpdateLogin(true)
        /** 这里做注册完成直接登录的方法
         * dispatch(login(res.data))
         * 这里获取到从哪个页面跳转到登录页，没有就跳转到首页
         * const fromPath = location.state?.from?.pathname || '/'
         * navigate(fromPath, { replace: true })
         */
      }
    } finally {
      onSetLoading(false)
    }
  }
  return (
    // 注册表单
    <Spin spinning={loading}>
      <Form form={form} layout="vertical" onFinish={submitLogin} autoComplete="off">
        <Form.Item
          name="username"
          label="用户名"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input placeholder="用户名" prefix={<UserOutlined />} size="large" />
        </Form.Item>

        <Form.Item name="email" label="邮箱" rules={[{ required: true, message: '请输入邮箱' }]}>
          <Input placeholder="邮箱" prefix={<MailOutlined />} size="large" />
        </Form.Item>

        <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password placeholder="密码" prefix={<LockOutlined />} size="large" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" size="large" block>
            注册
          </Button>
        </Form.Item>
      </Form>
    </Spin>
  )
}

export default RegisterPage
