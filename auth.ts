import api from './api'

export interface LoginRequest {
  username: string
  password: string
}

export interface User {
  id: number
  username: string
  name: string
  role: 'student' | 'teacher' | 'parent'
  email?: string
  student_id?: string
  created_at: string
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
  user: User
  token_type: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
  error?: string
}

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<TokenResponse>> => {
    return api.post('/auth/login', data)
  },

  refresh: async (refreshToken: string): Promise<ApiResponse<TokenResponse>> => {
    return api.post('/auth/refresh', { refresh_token: refreshToken })
  },

  logout: async (): Promise<ApiResponse<null>> => {
    return api.post('/auth/logout')
  },

  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return api.get('/auth/me')
  }
}
