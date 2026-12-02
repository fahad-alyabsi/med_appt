
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Mail, Lock } from 'lucide-react';
import './Auth.css';
import { showNotification } from '../components/Notification';
function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  showNotification('Login form submitted successfully!', 'success');
};

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <HeartPulse size={32} />
          <span>StayHealthy</span>
        </div>

        <h1>Welcome Back</h1>
        <p className="auth-description">
          Login to access your healthcare dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock size={18} />
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
