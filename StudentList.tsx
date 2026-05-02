import React, { useState, useEffect } from "react"
import { Table, Card, Tag, Input, Select, Button, message } from "antd"
import { SearchOutlined } from "@ant-design/icons"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"

const StudentList: React.FC = () => {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState("")
  const [riskFilter, setRiskFilter] = useState<number | undefined>(undefined)
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20, total: 0 })

  useEffect(() => {
    fetchStudents()
  }, [pagination.current, searchText, riskFilter])

  const fetchStudents = async () => {
    setLoading(true)
    try {
      const response = await api.get("/students", {
        params: {
          page: pagination.current,
          limit: pagination.pageSize,
          search: searchText,
          risk_level: riskFilter
        }
      })
      if (response.success) {
        setStudents(response.data.students)
        setPagination({ ...pagination, total: response.data.total })
      }
    } catch (error) {
      message.error("获取学生列表失败")
    } finally {
      setLoading(false)
    }
  }

  const getRiskTag = (level: number) => {
    const colorMap = { 1: "red", 2: "orange", 3: "yellow", 4: "green" }
    const textMap = { 1: "高危", 2: "严重", 3: "关注", 4: "正常" }
    return <Tag color={colorMap[level]}>{textMap[level]}</Tag>
  }

  const columns = [
    { title: "姓名", dataIndex: "name", key: "name" },
    { title: "学号", dataIndex: "student_id", key: "student_id" },
    { title: "风险等级", dataIndex: "risk_level", key: "risk_level", render: (level: number) => getRiskTag(level) },
    { title: "最近咨询", dataIndex: "last_chat", key: "last_chat", render: (time: string) => time ? new Date(time).toLocaleDateString() : "无" },
    { title: "待处理预警", dataIndex: "alert_count", key: "alert_count", render: (count: number) => count > 0 ? <Tag color="red">{count}</Tag> : <Tag>0</Tag> },
    {
      title: "操作",
      key: "action",
      render: (record: any) => <Button onClick={() => navigate(`/teacher/students/${record.id}`)}>查看详情</Button>
    }
  ]

  return (
    <div>
      <Card title="学生列表" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 16 }}>
          <Input placeholder="搜索姓名/学号" prefix={<SearchOutlined />} value={searchText} onChange={(e) => setSearchText(e.target.value)} style={{ width: 200 }} />
          <Select placeholder="风险等级" value={riskFilter} onChange={(val) => setRiskFilter(val)} style={{ width: 120 }} allowClear>
            <Select.Option value={1}>高危</Select.Option>
            <Select.Option value={2}>严重</Select.Option>
            <Select.Option value={3}>关注</Select.Option>
            <Select.Option value={4}>正常</Select.Option>
          </Select>
          <Button onClick={fetchStudents}>刷新</Button>
        </div>
      </Card>
      <Table columns={columns} dataSource={students} loading={loading} pagination={pagination} onChange={(page) => setPagination({ ...pagination, current: page.current || 1 })} />
    </div>
  )
}

export default StudentList
