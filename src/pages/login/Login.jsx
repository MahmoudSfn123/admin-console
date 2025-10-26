import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PasswordIcon from "@mui/icons-material/Password";
import EmailIcon from "@mui/icons-material/Email";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    let isValid = true;

    if (!email) {
      toast.warning("Please enter email");
      isValid = false;
    } else {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(email)) {
        toast.warning("Please enter a valid email");
        isValid = false;
      }
    }

    if (!password) {
      toast.warning("Please enter password");
      isValid = false;
    }

    return isValid;
  };

  const ProceedLogin = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/users");
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await res.json();

      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        toast.error("Invalid email or password");
        setLoading(false);
        return;
      }

      if (user.role !== "admin") {
        toast.error("You are not authorized as admin");
        setLoading(false);
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Admin login successful");
      
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      toast.error("Login failed: " + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="loginPage">
      <div className="loginContainer">
        <form onSubmit={ProceedLogin} className="loginForm">
          <div className="loginHeader">
            <div className="logoIcon">
              <AdminPanelSettingsIcon />
            </div>
            <div className="loginTitle">Admin Login</div>
            <div className="loginSubtitle">Sign in to access your dashboard</div>
          </div>

          <div className="loginInputs">
            <div className="inputGroup">
              <EmailIcon className="inputIcon" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="inputField"
              />
            </div>

            <div className="inputGroup">
              <PasswordIcon className="inputIcon" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="inputField"
              />
              <span 
                className="togglePassword"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          <div className="forgotPassword">
            Lost Password? <span>Click Here!</span>
          </div>

          <button 
            type="submit" 
            className={`submitButton ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>

      <ToastContainer 
        position="top-center" 
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default Login;