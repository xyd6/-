export type UserRole = 'student' | 'teacher' | 'parent'

export interface User {
  id: number
  username: string
  name: string
  role: UserRole
  email?: string
  student_id?: string
  created_at: string
}

export interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
}

export interface Message {
  id: number
  content: string
  role: 'user' | 'assistant'
  timestamp: string
  risk_level?: number
}

export interface ChatState {
  messages: Message[]
  sessionId: string | null
  isLoading: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
  error?: string
}
