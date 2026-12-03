import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Login from "./Pages/Login";
import SignIn from "./Pages/SignIn";
import EmployeeDashboard from "./Pages/EmployeeDashboard";
import ManagerDashboard from "./Pages/ManagerDashboard";
import NotFound from "./Pages/NotFound";
import "./App.css";
const App = () => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("taskManagerUser") || "null");
    } catch {
      return null;
    }
  });
  return (
    <>
      <ToastContainer position="top-right" />

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login setUser={setUser} />} />

        <Route path="/signIn" element={<SignIn />} />

        <Route
          path="/manager"
          element={
            user?.role === "manager" ? (
              <ManagerDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/employee"
          element={
            user?.role === "employee" ? (
              <EmployeeDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
