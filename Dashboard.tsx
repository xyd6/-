import React from 'react'
import { Card, Row, Col, Statistic } from 'antd'
import { UserOutlined, AlertOutlined, MessageOutlined } from '@ant-design/icons'

const TeacherDashboard: React.FC = () => {
  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>教师仪表盘</h2>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic title='学生总数' value={120} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title='待处理预警' value={5} prefix={<AlertOutlined />} valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title='今日咨询' value={23} prefix={<MessageOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title='高风险学生' value={3} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
      </Row>
      <Card style={{ marginTop: 24 }} title='功能开发中'>
        <p>学生列表、预警管理等功能将在后续阶段实现</p>
      </Card>
    </div>
  )
}

export default TeacherDashboard
