import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import UseForm from "../../hooks/UseForm";
import { useLogin } from "../../hooks/UseUser";
import { Person } from "@mui/icons-material";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const next = params.get("next") || "/";
  const { values, handleChange } = UseForm({
    email: "",
    password: "",
  });
  const loginMutation = useLogin(navigate, next);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate(values);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header with Logo */}
      <div
        className="w-full py-4 px-8 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.50)]

"
      >
        <img src="/EgliseLogo.png" alt="Eglise Logo" className="h-16 mx-auto" />
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="flex-1 flex items-center justify-center px-12 py-8">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Side - Illustration */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              {/* Login Illustration */}
              <img
                src="https://img.freepik.com/free-vector/access-control-system-abstract-concept_335657-3180.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Login Illustration"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div className="space-y-4">
              {/* Welcome Text */}
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                  Welcome to Eglise
                </h1>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Input with Icon */}
                <div>
                  <label className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                    <div className="w-7 h-7 bg-[#a8305d] rounded flex items-center justify-center">
                      <Person
                        className="text-white"
                        style={{ fontSize: "18px" }}
                      />
                    </div>
                    Registered Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-black focus:border-gray-900 focus:outline-none transition-colors text-sm bg-white"
                    placeholder="Enter your email address"
                    required
                  />
                </div>

                {/* Instruction Text */}
                <p className="text-xs text-gray-800 font-normal pt-1">
                  Please enter your registered password
                </p>

                {/* Password Input */}
                <div className="pt-1">
                  <label className="block text-lg font-bold text-gray-900 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-black focus:border-gray-900 focus:outline-none transition-colors text-sm bg-white text-gray-400"
                    placeholder="Password"
                    required
                  />
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded-full border-2 border-gray-900 accent-gray-600"
                    />
                    <span className="text-lg font-bold text-gray-900">Remember me</span>
                  </label>
                  <a
                    href="#"
                    className="text-lg font-bold text-[#a8305d] hover:text-[#8a2650] no-underline"
                  >
                    Forgot Password
                  </a>
                </div>

                {/* Error Message */}
                {loginMutation.isError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-lg">
                    {"Invalid credentials"}
                  </div>
                )}

                {/* Log in Button */}
                <button
                  type="submit"
                  disabled={loginMutation.isLoading}
                  className="w-full bg-[#a8305d] hover:bg-[#8a2650] text-white text-base font-semibold py-3.5 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-5 shadow-lg"
                >
                  {loginMutation.isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Loading...
                    </span>
                  ) : (
                    "Log in"
                  )}
                </button>
              </form>

              {/* Bottom Links */}
              <div className="flex items-center justify-center gap-3 text-xs font-bold text-gray-900 pt-4">
                <a href="#" className="hover:text-gray-700 no-underline">
                  Privacy
                </a>
                <span className="text-gray-400">✣</span>
                <a href="#" className="hover:text-gray-700 no-underline">
                  Terms
                </a>
                <span className="text-gray-400">✣</span>
                <a href="#" className="hover:text-gray-700 no-underline">
                  FAQ
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full py-4 px-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-bold text-gray-900">
          <span>V 1.0.1</span>
          <span>
            Copyright © 2024 Appzia Tec Solutions. All rights reserved.
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
