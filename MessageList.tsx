import React from 'react'
import { Tag } from 'antd'
import { UserOutlined, RobotOutlined } from '@ant-design/icons'
import { Message } from '../../types'
import './MessageList.css'

interface MessageListProps {
  messages: Message[]
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const getRiskTag = (level?: number) => {
    if (!level || level === 4) return null
    const colorMap = {
      1: 'red',
      2: 'orange',
      3: 'yellow'
    }
    const textMap = {
      1: '高风险',
      2: '中风险',
      3: '低风险'
    }
    return <Tag color={colorMap[level]}>{textMap[level]}</Tag>
  }

  return (
    <div className='message-list'>
      {messages.map((msg) => (
        <div key={msg.id} className={message-item }>
          <div className='message-avatar'>
            {msg.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
          </div>
          <div className='message-content'>
            <div className='message-header'>
              <span className='message-role'>{msg.role === 'user' ? '你' : 'AI助手'}</span>
              {getRiskTag(msg.risk_level)}
            </div>
            <div className='message-text'>{msg.content}</div>
            <div className='message-time'>
              {new Date(msg.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MessageList
