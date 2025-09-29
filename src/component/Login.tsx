import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../style/AuthPage.css";
import api from "../api"; // Axios instance

interface AuthPageProp {
  updateToken: (newToken: string) => void;
}

interface loginResponse {
  success: boolean;
  message: string;
  data?: {
    token: {
      accessToken: string;
      expiresIn: number;
    };
  };
  errorCode?: string;
  details?: {
    email?: string;
    password?: string;
  };
}

const AuthPage: React.FC<AuthPageProp> = ({ updateToken }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const endpoint = isLogin ? "/login" : "/signUp";
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const res = await api.post(endpoint, body, {
        headers: { "Content-Type": "application/json" },
      });

      const apiData: loginResponse = res.data;

      if (!apiData.success) {
        setError(apiData.message || "Something went wrong");
      } else {
        const tokenString = apiData.data?.token.accessToken;
        if (tokenString) {
          updateToken(tokenString);
          localStorage.setItem("token", tokenString);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence mode="wait">
          <motion.h2
            key={isLogin ? "login" : "signup"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            {isLogin ? "Welcome Back" : "Create Account"}
          </motion.h2>
        </AnimatePresence>

        <form onSubmit={handleSubmit}>
          <AnimatePresence>
            {!isLogin && (
              <motion.input
                key="name"
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                required
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </AnimatePresence>

          <motion.input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            whileFocus={{ scale: 1.02, borderColor: "#663399" }}
          />
          <motion.input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            whileFocus={{ scale: 1.02, borderColor: "#663399" }}
          />

          <AnimatePresence>
            {!isLogin && (
              <motion.input
                key="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={handleChange}
                required
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                whileFocus={{ scale: 1.02, borderColor: "#663399" }}
                transition={{ duration: 0.3 }}
              />
            )}
          </AnimatePresence>

          {error && <p className="error-text">{error}</p>}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isLogin ? "Login" : "Sign Up"}
          </motion.button>
        </form>

        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <motion.span
            whileHover={{ scale: 1.1, color: "#663399" }}
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </motion.span>
        </p>
      </motion.div>
    </div>
  );
};

export default AuthPage;
