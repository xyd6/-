import React from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { ConfigProvider } from "antd"
import zhCN from "antd/locale/zh_CN"
import Login from "./pages/auth/Login"
import Chat from "./pages/student/Chat"
import TeacherDashboard from "./pages/teacher/Dashboard"
import StudentList from "./pages/teacher/StudentList"
import StudentDetail from "./pages/teacher/StudentDetail"
import AlertsPage from "./pages/teacher/Alerts"
import ParentSummary from "./pages/parent/ChildSummary"
import AppLayout from "./components/layout/Layout"
import { useAuthStore } from "./store"
import "./styles/globals.css"

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const user = useAuthStore((state) => state.user)

  return (
    <ConfigProvider locale={zhCN}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/student" element={isAuthenticated ? <AppLayout><Chat /></AppLayout> : <Navigate to="/login" />}>
            <Route path="chat" element={<Chat />} />
          </Route>
          
          <Route path="/teacher" element={isAuthenticated ? <AppLayout><TeacherDashboard /></AppLayout> : <Navigate to="/login" />}>
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="students" element={<StudentList />} />
            <Route path="students/:studentId" element={<StudentDetail />} />
            <Route path="alerts" element={<AlertsPage />} />
          </Route>
          
          <Route path="/parent" element={isAuthenticated ? <AppLayout><ParentSummary /></AppLayout> : <Navigate to="/login" />}>
            <Route path="child-summary" element={<ParentSummary />} />
          </Route>
          
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
