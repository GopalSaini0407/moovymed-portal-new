import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
// import Files from "../pages/Files";
// import NotFound from "../pages/NotFound";
import Register from "../pages/Register";
import ProtectedRoute from "./ProtectedRoute";
import ForgotPassword from "../pages/ForgotPassword";
import Settings from "../pages/Settings";
import Demo from "../pages/Demo";

const AppRouter = () => {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={!token ? <Login /> : <Navigate to="/login" />}
      />
      <Route
        path="/register"
        element={!token ? <Register /> : <Navigate to="/dashboard" />}
      />
 <Route
        path="/forgot-password"
        element={!token ? <ForgotPassword /> : <Navigate to="/" />}
      />
      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/demo"
        element={
          <ProtectedRoute>
            <Demo/>
          </ProtectedRoute>
        }
      />
         <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings/>
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
};

export default AppRouter;
