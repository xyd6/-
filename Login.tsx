import React, { useState } from 'react'
import { Form, Input, Button, Card, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../../services/auth'
import { useAuthStore } from '../../store'
import './Login.css'

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const onFinish = async (values: any) => {
    setLoading(true)
    try {
      const response = await authApi.login({
        username: values.username,
        password: values.password
      })
      
      if (response.success) {
        const { access_token, refresh_token, user } = response.data
        setAuth(user, access_token, refresh_token)
        message.success('登录成功')
        
        if (user.role === 'student') navigate('/student/chat')
        else if (user.role === 'teacher') navigate('/teacher/dashboard')
        else if (user.role === 'parent') navigate('/parent/child-summary')
        else navigate('/')
      }
    } catch (error: any) {
      message.error(error.message || '登录失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='login-container'>
      <Card className='login-card' title='心理健康管理系统'>
        <Form name='login' onFinish={onFinish} size='large'>
          <Form.Item name='username' rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder='用户名' />
          </Form.Item>
          <Form.Item name='password' rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder='密码' />
          </Form.Item>
          <Form.Item>
            <Button type='primary' htmlType='submit' loading={loading} block>登录</Button>
          </Form.Item>
        </Form>
        <div className='login-tip'>
          <p>测试账号：student1 / password123</p>
        </div>
      </Card>
    </div>
  )
}

export default Login
