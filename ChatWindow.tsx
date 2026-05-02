import React, { useState, useEffect, useRef } from 'react'
import { Input, Button, Spin, message } from 'antd'
import { SendOutlined } from '@ant-design/icons'
import { chatApi } from '../../services/chat'
import { useChatStore, useAuthStore } from '../../store'
import MessageList from './MessageList'
import './ChatWindow.css'

const ChatWindow: React.FC = () => {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { messages, sessionId, isLoading, addMessage, setSessionId, setLoading } = useChatStore()
  const user = useAuthStore((state) => state.user)

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      content: inputValue,
      role: 'user',
      timestamp: new Date().toISOString()
    }
    addMessage(userMessage)
    setInputValue('')
    setLoading(true)

    try {
      const response = await chatApi.sendMessage({
        message: inputValue,
        session_id: sessionId
      })

      if (response.success) {
        const { response: aiResponse, session_id, risk_level } = response.data
        setSessionId(session_id)

        const assistantMessage = {
          id: Date.now() + 1,
          content: aiResponse,
          role: 'assistant',
          timestamp: new Date().toISOString(),
          risk_level
        }
        addMessage(assistantMessage)
      }
    } catch (error: any) {
      message.error('发送失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='chat-window'>
      <div className='chat-header'>
        <h2>心理陪伴助手</h2>
        <p>你好，{user?.name}！有什么想和我聊聊吗？</p>
      </div>

      <div className='chat-messages'>
        <MessageList messages={messages} />
        {isLoading && <Spin className='loading-spin' />}
        <div ref={messagesEndRef} />
      </div>

      <div className='chat-input'>
        <Input.TextArea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder='输入你想说的话...'
          autoSize={{ minRows: 2, maxRows: 4 }}
          onPressEnter={(e) => {
            if (!e.shiftKey) {
              e.preventDefault()
              sendMessage()
            }
          }}
        />
        <Button type='primary' icon={<SendOutlined />} onClick={sendMessage} loading={isLoading}>发送</Button>
      </div>
    </div>
  )
}

export default ChatWindow
