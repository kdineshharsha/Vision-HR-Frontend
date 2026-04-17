
import Login from './pages/login'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/authContext'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/dashboard'
import Leaves from './pages/leaves'
import MyAttendance from './pages/myAttendance'
import Payslips from './pages/payslips'
import Profile from './pages/profile'

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/attendance" element={<MyAttendance />} />
            <Route path="/leaves" element={<Leaves />} />
            <Route path="/payslips" element={<Payslips />} />
            <Route path="/profile" element={<Profile />} />


          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
