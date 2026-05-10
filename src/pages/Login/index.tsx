import './login.less'
import LoginPage from './components/Login'
import RegisterPage from './components/Register'
import { useState } from 'react'
import { Card, Typography, Button } from 'antd'
export default function LoginRegister() {
  const [loginStatus, setLoginStatus] = useState(true)
  const { Title, Text } = Typography
  const [loading, setLoading] = useState(false)
  const onRegisterSuccess = (value: boolean) => {
    setLoginStatus(value)
  }
  return (
    <div className="login-page">
      <Card className="login-card">
        <div className="text-center mb-6">
          <Title level={2}>{loginStatus ? '欢迎登录' : '用户注册'}</Title>
          <Text type="secondary">{loginStatus ? '请输入账号密码登录' : '请填写信息完成注册'}</Text>
        </div>
        {loginStatus ? (
          <LoginPage loading={loading} onSetLoading={setLoading} />
        ) : (
          <RegisterPage
            loading={loading}
            onSetLoading={setLoading}
            onUpdateLogin={onRegisterSuccess}
          />
        )}
        {/* 切换 */}
        <div className="text-center">
          {loginStatus ? (
            <Text>
              还没有账号？
              <Button
                disabled={loading}
                type="link"
                onClick={() => {
                  setLoginStatus(false)
                }}
              >
                立即注册
              </Button>
            </Text>
          ) : (
            <Text>
              已有账号？
              <Button
                disabled={loading}
                type="link"
                onClick={() => {
                  setLoginStatus(true)
                }}
              >
                立即登录
              </Button>
            </Text>
          )}
        </div>
      </Card>
    </div>
  )
}
