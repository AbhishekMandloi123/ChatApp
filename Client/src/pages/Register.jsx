import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../config/api";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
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

    if (!formData.fullName || !formData.email || !formData.mobileNumber || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (formData.mobileNumber.length !== 10) {
      toast.error("Mobile number must be 10 digits");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/register", formData);
      
      toast.success(res.data.message || "Registration successful");
      
      setFormData({
        fullName: "",
        email: "",
        mobileNumber: "",
        password: "",
      });

      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-8">
      <div className="bg-base-100 rounded-lg shadow-2xl p-8 w-full max-w-md border border-base-300">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-base-content mb-2">Create Account</h1>
          <p className="text-base-content/70">Join ChatKaro and start chatting</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name Input */}
          <div>
            <label className="block text-sm font-medium text-base-content mb-2">
              👤 Full Name
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              className="input input-bordered w-full bg-base-100 text-base-content border-base-300 focus:border-primary"
              required
            />
          </div>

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

          {/* Mobile Number Input */}
          <div>
            <label className="block text-sm font-medium text-base-content mb-2">
              📱 Mobile Number
            </label>
            <input
              type="tel"
              name="mobileNumber"
              placeholder="Enter 10-digit mobile number"
              maxLength="10"
              value={formData.mobileNumber}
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

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full text-white font-bold"
          >
            {loading ? "⏳ Registering..." : "🔐 Register"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-base-300"></div>
          <span className="px-3 text-base-content/50">OR</span>
          <div className="flex-1 border-t border-base-300"></div>
        </div>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-base-content/70">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-bold hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;