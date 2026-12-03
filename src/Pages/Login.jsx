import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../Components/axios";

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);
      const user = response.data?.info;
      const accessToken = response.data?.accessToken;

      if (
        !user ||
        !["manager", "employee"].includes(user.role) ||
        !accessToken
      ) {
        toast.error("Login response is missing valid account details.");
        return;
      }

      console.log("Login Response:", response.data);

      sessionStorage.setItem("taskManagerUser", JSON.stringify(user));
      sessionStorage.setItem("taskManagerToken", accessToken);
      setUser(user);

      toast.success(response.data.msg || "Login successful!");

      setFormData({
        email: "",
        password: "",
      });

      navigate(user.role === "manager" ? "/manager" : "/employee", {
        replace: true,
      });
    } catch (err) {
      console.error("Login Error:", err.response?.data || err.message);

      toast.error(
        err.response?.data?.msg ||
          err.response?.data?.message ||
          "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-6 rounded-xl shadow-md space-y-4"
      >
        {/* Heading */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>

          <p className="text-sm text-gray-500 mt-1">
            Login to your Task Manager
          </p>
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            disabled={loading}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
            disabled={loading}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-600 pt-1">
          Don't have an account?{" "}
          <Link
            to="/signin"
            className="text-blue-600 font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
