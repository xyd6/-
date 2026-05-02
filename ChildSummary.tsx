import React, { useState, useEffect } from "react"
import { Card, Descriptions, Tag, List, Spin, Alert, Row, Col, Statistic, message } from "antd"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { parentApi } from "../../services/parent"

const ParentSummary: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState<any>(null)
  const [trendData, setTrendData] = useState<any>(null)
  const [suggestions, setSuggestions] = useState<any>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    setLoading(true)
    setError(false)
    try {
      const summaryRes = await parentApi.getChildSummary()
      if (summaryRes.success) setSummary(summaryRes.data)

      const trendRes = await parentApi.getHistoryTrend(30)
      if (trendRes.success) setTrendData(trendRes.data)

      const suggestRes = await parentApi.getSmartSuggestions()
      if (suggestRes.success) setSuggestions(suggestRes.data)
    } catch (err) {
      setError(true)
      message.error("加载失败，请检查网络")
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    if (status === "需要帮助") return "red"
    if (status === "需要关注") return "orange"
    if (status === "有些压力") return "yellow"
    return "green"
  }

  const getTrendDirection = (direction: string) => {
    if (direction === "improving") return { text: "状态改善", color: "green" }
    if (direction === "concerning") return { text: "需要关注", color: "orange" }
    return { text: "状态稳定", color: "blue" }
  }

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>孩子心理状态摘要</h2>
      
      {loading && <Spin size="large" style={{ display: "block", margin: "50px auto" }} />}
      
      {error && <Alert message="无法获取孩子信息，请确认已关联孩子账号" type="error" />}
      
      {!loading && !error && summary && (
        <>
          <Row gutter={16} style={{ marginBottom: 16 }}>
            <Col span={6}>
              <Card><Statistic title="当前状态" value={summary.overall_status} valueStyle={{ color: getStatusColor(summary.overall_status) }} /></Card>
            </Col>
            <Col span={6}>
              <Card><Statistic title="本周咨询" value={summary.chat_frequency.this_week} suffix="次" /></Card>
            </Col>
            <Col span={6}>
              <Card><Statistic title="上周咨询" value={summary.chat_frequency.last_week} suffix="次" /></Card>
            </Col>
            {trendData && trendData.stats && (
              <Col span={6}>
                <Card><Statistic title="趋势" value={getTrendDirection(trendData.stats.trend_direction).text} valueStyle={{ color: getTrendDirection(trendData.stats.trend_direction).color }} /></Card>
              </Col>
            )}
          </Row>

          <Card title="基本信息" style={{ marginBottom: 16 }}>
            <Descriptions bordered column={2}>
              <Descriptions.Item label="孩子姓名">{summary.child_name}</Descriptions.Item>
              <Descriptions.Item label="整体状态"><Tag color={getStatusColor(summary.overall_status)}>{summary.overall_status}</Tag></Descriptions.Item>
              <Descriptions.Item label="近期情绪">{summary.recent_mood}</Descriptions.Item>
              <Descriptions.Item label="最后更新">{summary.last_update || "无记录"}</Descriptions.Item>
            </Descriptions>
          </Card>

          {trendData && trendData.trend && trendData.trend.length > 0 && (
            <Card title="历史趋势（最近30天）" style={{ marginBottom: 16 }}>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={trendData.trend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[1, 4]} reversed />
                  <Tooltip />
                  <Line type="monotone" dataKey="risk_level" stroke="#1890ff" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              {trendData.stats && (
                <Row gutter={16} style={{ marginTop: 16 }}>
                  <Col span={8}><Statistic title="平均风险等级" value={trendData.stats.avg_level} precision={2} /></Col>
                  <Col span={8}><Statistic title="高风险天数" value={trendData.stats.high_risk_days} suffix="天" valueStyle={{ color: "#cf1322" }} /></Col>
                  <Col span={8}><Statistic title="咨询次数" value={trendData.stats.total_sessions} suffix="次" /></Col>
                </Row>
              )}
            </Card>
          )}

          {suggestions && suggestions.suggestions && (
            <Card title="智能建议" style={{ marginBottom: 16 }}>
              <Alert message={`当前主要关注：${suggestions.primary_concern}`} type="info" style={{ marginBottom: 16 }} />
              
              {suggestions.suggestions.immediate && suggestions.suggestions.immediate.length > 0 && (
                <Card type="inner" title="立即行动" style={{ marginBottom: 8 }}>
                  <List dataSource={suggestions.suggestions.immediate} renderItem={(item: string) => <List.Item><Tag color="red">紧急</Tag> {item}</List.Item>} />
                </Card>
              )}

              {suggestions.suggestions.daily && suggestions.suggestions.daily.length > 0 && (
                <Card type="inner" title="日常建议" style={{ marginBottom: 8 }}>
                  <List dataSource={suggestions.suggestions.daily} renderItem={(item: string) => <List.Item>{item}</List.Item>} />
                </Card>
              )}

              {suggestions.suggestions.activities && suggestions.suggestions.activities.length > 0 && (
                <Card type="inner" title="活动建议" style={{ marginBottom: 8 }}>
                  <List dataSource={suggestions.suggestions.activities} renderItem={(item: string) => <List.Item>{item}</List.Item>} />
                </Card>
              )}
            </Card>
          )}

          <Card style={{ marginTop: 16, background: "#f5f5f5" }}>
            <Alert message="隐私保护提示" description="为保护孩子隐私，家长端不显示聊天记录原文，仅显示心理状态摘要、历史趋势和智能建议。所有数据基于AI分析生成，仅供参考。" type="info" />
          </Card>
        </>
      )}
    </div>
  )
}

export default ParentSummary
