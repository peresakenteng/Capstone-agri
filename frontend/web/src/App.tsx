import { Navigate, Route, Routes } from "react-router";
import Dashboard from "./pages/app/Dashboard";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import AppLayout from "./pages/app/_Layout";
import Profile from "./pages/app/Profile";
import Trucks from "./pages/app/Trucks";
import Trailers from "./pages/app/Trailers";
import Drivers from "./pages/app/Drivers";
import Landing from "./pages/Landing";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/home" element={<Home />} />

      <Route path="/auth">
        <Route index element={<Navigate to="sign-in" replace />} />
        <Route path="sign-in" element={<Login flow="signin" />} />
        <Route path="sign-up" element={<Login flow="signup" />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route path="/app">
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="drivers" element={<Drivers />} />
          <Route path="profile" element={<Profile />} />
          <Route path="trucks" element={<Trucks />} />
          <Route path="trailers" element={<Trailers />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
