import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../config/api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", formData);
      
      toast.success(res.data.message || "Login successful");
      
      // Store user data and token
      sessionStorage.setItem("user", JSON.stringify(res.data.data));
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      setFormData({ email: "", password: "" });
      navigate("/dashboard");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="bg-base-100 rounded-lg shadow-2xl p-8 w-full max-w-md border border-base-300">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-base-content mb-2">Welcome Back</h1>
          <p className="text-base-content/70">Login to your ChatKaro account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-base-content mb-2">
              📧 Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="input input-bordered w-full bg-base-100 text-base-content border-base-300 focus:border-primary"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-base-content mb-2">
              🔒 Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="input input-bordered w-full bg-base-100 text-base-content border-base-300 focus:border-primary"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-base-content/60 hover:text-base-content"
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full text-white font-bold"
          >
            {loading ? "⏳ Logging in..." : "🔑 Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-base-300"></div>
          <span className="px-3 text-base-content/50">OR</span>
          <div className="flex-1 border-t border-base-300"></div>
        </div>

        {/* Register Link */}
        <div className="text-center">
          <p className="text-base-content/70">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary font-bold hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>

        {/* Forgot Password Link */}
        <div className="text-center mt-4">
          <a href="#" className="text-sm text-base-content/50 hover:text-base-content">
            Forgot password?
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;