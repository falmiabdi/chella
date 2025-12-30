import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { useNavigate } from "react-router-dom";
import { registerUser, clearError } from "../features/auth/slice/authslice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";

const Register = () => {
  const { user, loading, error, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    refferedBy: "", // Optional referral code
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  // Clear error when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    dispatch(clearError());

    // Validate required fields
    if (
      !formData.fullName.trim() ||
      !formData.username.trim() ||
      !formData.password.trim() ||
      !formData.refferedBy.trim()
    ) {
      dispatch(clearError()); // Set error state
      return;
    }

    // Prepare data for API
    const userData = {
      fullName: formData.fullName,
      username: formData.username,
      password: formData.password,
      refferedBy: formData.refferedBy,
      ...(formData.refferedBy.trim() && { refferedBy: formData.refferedBy }),
    };

    const result = await dispatch(registerUser(userData));

    console.log("Register response:", result);

    if (registerUser.fulfilled.match(result)) {
      console.log("Registration successful!");
      // User will be automatically redirected to dashboard via useEffect
    }
  };

  // Handle change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear error when user starts typing
    if (error) {
      dispatch(clearError());
    }
  };

  return (
    <section className="mt-3 flex flex-col justify-center items-center tracking-tight">
      <h1 className="text-center text-lg font-semibold text-yellow-400">
        Chella
      </h1>
      <p className="text-gray-400 text-center text-sm mb-5">
        Welcome back to your rewards
      </p>
      <Card className="w-[350px] p-5 shadow-xl bg-gray-900 border-gray-700">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name input */}
          <div>
            <label className="text-gray-300 text-sm">Full Name</label>
            <Input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              className="mt-1"
              required
              disabled={loading}
            />
          </div>

          {/* Username input */}
          <div>
            <label className="text-gray-300 text-sm">Username</label>
            <Input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              className="mt-1"
              required
              disabled={loading}
            />
          </div>

          {/* Password input */}
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <Input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="mt-1"
              required
              disabled={loading}
            />
          </div>

          {/* Optional Referral Code input */}
          <div>
            <label className="text-gray-300 text-sm">
              Referral Code <span className="text-gray-500">(Optional)</span>
            </label>
            <Input
              type="text"
              name="refferedBy"
              placeholder="Enter referral code if any"
              value={formData.refferedBy}
              onChange={handleChange}
              className="mt-1"
              disabled={loading}
            />
          </div>

          <div className="flex flex-col items-center space-y-4">
            <Button
              type="submit"
              className="w-full py-3 bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-500 disabled:opacity-50"
              size="sm"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Register"}
            </Button>

            <div className="w-full text-center">
              <a
                href="/FormLogin"
                className="text-sm text-yellow-400 hover:underline"
              >
                Already have an account? Login
              </a>
            </div>

            {/* Status messages */}
            <div className="mt-4 text-center w-full">
              {loading && (
                <p className="text-blue-500 animate-pulse">
                  Creating your account...
                </p>
              )}
              {error && (
                <p className="text-red-500 bg-red-50 p-2 rounded">
                  Error: {error}
                </p>
              )}
              {user && !loading && !error && (
                <p className="text-green-500">
                  Welcome, {user.fullName}! Redirecting...
                </p>
              )}
            </div>
          </div>
        </form>
      </Card>
    </section>
  );
};

export default Register;
