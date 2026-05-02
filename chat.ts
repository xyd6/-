import api from './api'

export interface SendMessageRequest {
  message: string
  session_id?: string
}

export interface Message {
  id: number
  content: string
  role: 'user' | 'assistant'
  timestamp: string
  risk_level?: number
}

export interface SendMessageResponse {
  message_id: number
  response: string
  session_id: string
  risk_level: number
  timestamp: string
}

export interface ChatHistoryResponse {
  messages: Message[]
  total: number
  page: number
  limit: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
  error?: string
}

export const chatApi = {
  sendMessage: async (data: SendMessageRequest): Promise<ApiResponse<SendMessageResponse>> => {
    return api.post('/chat/send', data)
  },

  getHistory: async (params?: {
    student_id?: number
    session_id?: string
    page?: number
    limit?: number
  }): Promise<ApiResponse<ChatHistoryResponse>> => {
    return api.get('/chat/history', { params })
  },

  getSessions: async (): Promise<ApiResponse<any>> => {
    return api.get('/chat/sessions')
  }
}
