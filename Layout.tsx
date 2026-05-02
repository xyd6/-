import React from "react"
import { Layout, Menu, Button } from "antd"
import { useNavigate, useLocation } from "react-router-dom"
import { LogoutOutlined } from "@ant-design/icons"
import { useAuthStore } from "../../store"

const { Header, Content, Sider } = Layout

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const clearAuth = useAuthStore((state) => state.clearAuth)

  const handleLogout = () => {
    clearAuth()
    navigate("/login")
  }

  const getMenuItems = () => {
    if (user?.role === "student") {
      return [{ key: "/student/chat", label: "心理陪伴" }]
    } else if (user?.role === "teacher") {
      return [
        { key: "/teacher/dashboard", label: "仪表盘" },
        { key: "/teacher/students", label: "学生列表" },
        { key: "/teacher/alerts", label: "预警管理" }
      ]
    } else if (user?.role === "parent") {
      return [{ key: "/parent/child-summary", label: "孩子状态" }]
    }
    return []
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ color: "white", fontSize: "18px" }}>心理健康管理系统</div>
        <div>
          <span style={{ color: "white", marginRight: "16px" }}>
            {user?.name} ({user?.role === "student" ? "学生" : user?.role === "teacher" ? "教师" : "家长"})
          </span>
          <Button icon={<LogoutOutlined />} onClick={handleLogout}>退出</Button>
        </div>
      </Header>
      <Layout>
        <Sider width={200}>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={getMenuItems()}
            onClick={({ key }) => navigate(key)}
            style={{ height: "100%", borderRight: 0 }}
          />
        </Sider>
        <Content style={{ padding: "24px", background: "#fff", minHeight: "280px" }}>{children}</Content>
      </Layout>
    </Layout>
  )
}

export default AppLayout
