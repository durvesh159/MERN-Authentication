import React from "react";
import { Link } from "react-router-dom";
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="mb-4 fade-in">🚀 Welcome to MERN Auth App</h1>
      <p className="mb-5 fs-5 fade-in delay-1">Please signup or login to continue</p>
      
      <div className="d-flex gap-3 fade-in delay-2">
        <Link to="/signup" className="btn btn-lg btn-rounded btn-signup">
          Signup
        </Link>
        <Link to="/login" className="btn btn-lg btn-rounded btn-login">
          Login
        </Link>
      </div>
    </div>
  );
}
