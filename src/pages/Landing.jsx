import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/button";
import "./Landing.css";
import logo from "../assets/celtechlogo.png"

const Landing = () => {
  return (
    <section className="landing-container">
      <div className="School-name">
        <img src={logo} alt="Logo" className="llogo" />
        <h1 className="logo-title">Central Luzon College of Science and Technology</h1>
      </div>

    <div className="landing-container">
      <div className="landing-box">
        <h1 className="landing-title">Health Records Portal</h1>
        <p className="landing-text">Welcome! Please sign in to access your dashboard.</p>

        <Link to="/login">
          <Button text="Go to Login" />
        </Link>
      </div>
    </div>
    </section>
  );
};

export default Landing;
