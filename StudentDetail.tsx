import React, { useState, useEffect } from "react"
import { Card, Descriptions, Timeline, Tag, Button, message } from "antd"
import { useParams, useNavigate } from "react-router-dom"
import api from "../../services/api"

const StudentDetail: React.FC = () => {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchStudentDetail()
  }, [studentId])

  const fetchStudentDetail = async () => {
    setLoading(true)
    try {
      const response = await api.get(`/students/${studentId}`)
      if (response.success) {
        setStudent(response.data)
      } else {
        message.error("获取学生详情失败")
      }
    } catch (error) {
      message.error("加载失败")
    } finally {
      setLoading(false)
    }
  }

  const getRiskTag = (level: number) => {
    const colorMap = { 1: "red", 2: "orange", 3: "yellow", 4: "green" }
    const textMap = { 1: "高危", 2: "严重", 3: "关注", 4: "正常" }
    return <Tag color={colorMap[level]}>{textMap[level]}</Tag>
  }

  return (
    <div>
      <Button onClick={() => navigate("/teacher/students")} style={{ marginBottom: 16 }}>返回列表</Button>
      
      <Card title="学生详情" loading={loading}>
        {student && (
          <>
            <Descriptions bordered column={2}>
              <Descriptions.Item label="姓名">{student.name}</Descriptions.Item>
              <Descriptions.Item label="学号">{student.student_id}</Descriptions.Item>
              <Descriptions.Item label="邮箱">{student.email}</Descriptions.Item>
              <Descriptions.Item label="风险等级">{getRiskTag(student.risk_level)}</Descriptions.Item>
            </Descriptions>

            <Card title="聊天统计" style={{ marginTop: 16 }}>
              <Descriptions bordered column={2}>
                <Descriptions.Item label="总消息数">{student.chat_summary.total_messages}</Descriptions.Item>
                <Descriptions.Item label="最近30天">{student.chat_summary.last_30_days}</Descriptions.Item>
                <Descriptions.Item label="最后咨询">{student.chat_summary.last_session || "无"}</Descriptions.Item>
              </Descriptions>
            </Card>

            <Card title="风险历史" style={{ marginTop: 16 }}>
              <Timeline items={student.risk_history.map((r: any) => ({
                color: r.level === 1 ? "red" : r.level === 2 ? "orange" : "gray",
                children: <div>
                  <Tag color={r.level <= 2 ? "red" : "default"}>风险等级: {r.level}</Tag>
                  <div>{new Date(r.timestamp).toLocaleDateString()}</div>
                  {r.keywords && <div>关键词: {r.keywords.join(", ")}</div>}
                </div>
              }))} />
            </Card>

            <Card title="预警记录" style={{ marginTop: 16 }}>
              {student.alerts.map((a: any) => (
                <Card.Grid key={a.id} style={{ width: "100%" }}>
                  <Tag color={a.level === 1 ? "red" : "orange"}>Level {a.level}</Tag>
                  <Tag>{a.status}</Tag>
                  <div>{new Date(a.created_at).toLocaleDateString()}</div>
                </Card.Grid>
              ))}
            </Card>
          </>
        )}
      </Card>
    </div>
  )
}

export default StudentDetail
