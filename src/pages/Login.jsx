import { useState } from "react";
import Button from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { Card } from "../components/ui/card";
import heroImage from "../assets/bghero.jpg";
import logo from "../assets/celtechlogo.png";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password, role });
  };

  return (
    <div className="login-container">
        
      {/* Left badidot */}
      <div className="login-left-panel">
        <div className="logo">
            <h1 className="logo-ini">M</h1>
            <p className="logo-sub">Medicare</p>
        </div>
        <img
          src={heroImage}
          alt="Abstract geometric background"
          className="login-hero-img"
        />
        <div className="login-left-content">
          <h1>
            One portal
            <br />
            all your
            <br />
            health records
          </h1>
          <p>
            Sign in to view updates, reports, and personal wellness information.
          </p>
        </div>
      </div>

    {/* Right badidot */}
      <div className="login-right-panel">
        <div className="logo1-img">
            <img src={logo} alt="Logo" className="logo1" />
        </div>
        <Card className="login-card">
          <div className="login-header">
            <h2>Welcome back!</h2>
            <p>Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            
            <div className="login-field">
              <Label htmlFor="role">Role</Label>
              <Select
                value={role}
                onChange={setRole}
                placeholder="Select your role"
                options={[
                  { value: "student", label: "Student" },
                  { value: "admin", label: "Admin" },
                  { value: "nurse", label: "Nurse"}
                ]}
              />
            </div>

            <div className="login-field">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="login-forgot">
              <a href="#">Forgot Password?</a>
            </div>

            <Button type="submit" text="Signin" className="login-button">
            </Button>
          </form>

          <div className="login-footer">
            Don't have an account? <a href="#">Contact Admin</a>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
