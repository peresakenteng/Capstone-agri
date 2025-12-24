import { Navigate, Route, Routes } from "react-router"
import Home from "./pages/Home"
import Dashboard from "./pages/app/Dashboard"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import ForgotPassword from "./pages/auth/ForgotPassword"

function App() {


  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/auth">
      <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>



      <Route path="/app" >
        <Route index element={<Dashboard />} />
      </Route> 
    </Routes>
  )
}

export default App
