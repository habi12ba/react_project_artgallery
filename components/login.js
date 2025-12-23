import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import '../styles/login.css'; // Update the path as needed

const Login = () => {
  const [isSignUpActive, setIsSignUpActive] = useState(false);

  const toggleForm = () => {
    setIsSignUpActive(!isSignUpActive);
  };

  return (
    <div className="login-page">
      {/* Navigation Bar */}
      <nav>
        <div className="navigation-menu">
          <div className="logo-img">
            <img src="images/logo.jpg" alt="logo" />
          </div>
          <div className="menus">
            <ul>
              <Link to="/ExhibitionPage">home<i className="fa-solid fa-house"></i></Link>
              <Link to="/exhibition">Exhibition<i className="fa-solid fa-place-of-worship"></i></Link>
              <Link to="/about">About<i className="fa-brands fa-artstation"></i></Link>
              <Link to="/shop">Shop<i className="fa-solid fa-cart-shopping"></i></Link>
              <Link to="/login" target="_blank">Login<i className="fa-solid fa-user"></i></Link>
            </ul>
          </div>
        </div>
      </nav>

      <div className={`wrapper ${isSignUpActive ? 'active' : ''}`}>
        {/* Sign In Form */}
        <div className="form-wrapper sign-in">
          <form>
            <h2>Login</h2>
            <div className="input-group">
              <input type="text" required />
              <label>Username</label>
            </div>
            <div className="input-group">
              <input type="password" required />
              <label>Password</label>
            </div>
            <div className="remember">
              <label>
                <input type="checkbox" /> Remember me
              </label>
            </div>
            <button type="submit">Login</button>
            <div className="signUp-link">
              <p>
                Don't have an account?{' '}
                <a href="#" onClick={toggleForm}>
                  Sign Up
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Sign Up Form */}
        <div className="form-wrapper sign-up">
          <form>
            <h2>Sign Up</h2>
            <div className="input-group">
              <input type="text" required />
              <label>Username</label>
            </div>
            <div className="input-group">
              <input type="email" required />
              <label>Email</label>
            </div>
            <div className="input-group">
              <input type="password" required />
              <label>Password</label>
            </div>
            <div className="remember">
              <label>
                <input type="checkbox" /> I agree to the terms
              </label>
            </div>
            <button type="submit">Sign Up</button>
            <div className="signUp-link">
              <p>
                Already have an account?{' '}
                <a href="#" onClick={toggleForm}>
                  Sign In
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;



