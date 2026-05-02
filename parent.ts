import api from "./api"

export interface ChildSummary {
  child_name: string
  overall_status: string
  recent_mood: string
  chat_frequency: {
    this_week: number
    last_week: number
  }
  last_update: string
}

export interface TrendData {
  date: string
  risk_level: number
}

export interface TrendStats {
  avg_level: number
  high_risk_days: number
  total_sessions: number
  trend_direction: string
}

export interface HistoryTrend {
  trend: TrendData[]
  stats: TrendStats
}

export interface SmartSuggestions {
  primary_concern: string
  suggestions: {
    immediate: string[]
    daily: string[]
    activities: string[]
  }
  generated_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
  error?: string
}

export const parentApi = {
  getChildSummary: async (): Promise<ApiResponse<ChildSummary>> => {
    return api.get("/parents/child-summary")
  },

  getHistoryTrend: async (days: number = 30): Promise<ApiResponse<HistoryTrend>> => {
    return api.get("/parents/history-trend", { params: { days } })
  },

  getSmartSuggestions: async (): Promise<ApiResponse<SmartSuggestions>> => {
    return api.get("/parents/smart-suggestions")
  }
}
