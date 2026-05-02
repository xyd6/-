import React, { useState, useEffect } from "react"
import { Table, Card, Tag, Modal, Input, Button, message, Statistic, Row, Col } from "antd"
import api from "../../services/api"

const Alerts: React.FC = () => {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({ pending: 0, level_1: 0, level_2: 0 })
  const [handleModal, setHandleModal] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<any>(null)
  const [actionText, setActionText] = useState("")
  const [notesText, setNotesText] = useState("")

  useEffect(() => {
    fetchAlerts()
  }, [])

  const fetchAlerts = async () => {
    setLoading(true)
    try {
      const response = await api.get("/alerts")
      if (response.success) {
        setAlerts(response.data.alerts)
        setStats(response.data.stats)
      }
    } catch (error) {
      message.error("获取预警列表失败")
    } finally {
      setLoading(false)
    }
  }

  const handleAlert = async () => {
    if (!actionText) {
      message.error("请填写处理措施")
      return
    }
    try {
      const response = await api.put(`/alerts/${selectedAlert.id}/handle`, {
        action: actionText,
        notes: notesText
      })
      if (response.success) {
        message.success("预警处理成功")
        setHandleModal(false)
        fetchAlerts()
      }
    } catch (error) {
      message.error("处理失败")
    }
  }

  const getLevelTag = (level: number) => {
    if (level === 1) return <Tag color="red">高危</Tag>
    if (level === 2) return <Tag color="orange">严重</Tag>
    return <Tag>Level {level}</Tag>
  }

  const getStatusTag = (status: string) => {
    const colorMap = { pending: "red", handled: "green", closed: "gray" }
    return <Tag color={colorMap[status]}>{status}</Tag>
  }

  const columns = [
    { title: "学生姓名", dataIndex: "student_name", key: "student_name" },
    { title: "预警等级", dataIndex: "level", key: "level", render: (level: number) => getLevelTag(level) },
    { title: "状态", dataIndex: "status", key: "status", render: (status: string) => getStatusTag(status) },
    { title: "预警信息", dataIndex: "message", key: "message", ellipsis: true },
    { title: "创建时间", dataIndex: "created_at", key: "created_at", render: (time: string) => new Date(time).toLocaleDateString() },
    { title: "处理人", dataIndex: "handler_name", key: "handler_name", render: (name: string) => name || "未处理" },
    {
      title: "操作",
      key: "action",
      render: (record: any) => record.status === "pending" && <Button onClick={() => { setSelectedAlert(record); setHandleModal(true); }}>处理</Button>
    }
  ]

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card>
            <Statistic title="待处理预警" value={stats.pending} valueStyle={{ color: "#cf1322" }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="高危预警" value={stats.level_1} valueStyle={{ color: "#cf1322" }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="严重预警" value={stats.level_2} valueStyle={{ color: "#faad14" }} />
          </Card>
        </Col>
      </Row>

      <Card title="预警列表">
        <Table columns={columns} dataSource={alerts} loading={loading} />
      </Card>

      <Modal title="处理预警" open={handleModal} onOk={handleAlert} onCancel={() => setHandleModal(false)}>
        <Input.TextArea placeholder="处理措施" value={actionText} onChange={(e) => setActionText(e.target.value)} rows={3} />
        <Input.TextArea placeholder="备注（可选）" value={notesText} onChange={(e) => setNotesText(e.target.value)} rows={2} style={{ marginTop: 8 }} />
      </Modal>
    </div>
  )
}

export default Alerts
