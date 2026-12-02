
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import './Home.css';

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-label">
              YOUR HEALTH, OUR PRIORITY
            </span>

            <h1>
              Healthcare Made
              <span> Accessible to Everyone.</span>
            </h1>

            <p>
              Connect with trusted healthcare professionals
              and book appointments anytime, anywhere.
              Your journey to better health starts here.
            </p>

            <div className="hero-actions">
              <Link to="/appointments" className="primary-btn">
                Book an Appointment <ArrowRight size={18} />
              </Link>

              <Link to="/signup" className="secondary-btn">
                Join StayHealthy
              </Link>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={20} />
              <span>Accessible healthcare you can trust</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-placeholder">
              <Stethoscope size={90} />
              <span>Healthcare for Everyone</span>
            </div>

            <div className="floating-card">
              <div className="floating-icon">
                <CalendarDays size={22} />
              </div>
              <div>
                <strong>Easy Booking</strong>
                <small>Book anytime, anywhere</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features container">
        <div className="section-heading">
          <span>WHY STAYHEALTHY?</span>
          <h2>Healthcare Without Limits</h2>
          <p>Making quality healthcare accessible to everyone.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <CalendarDays />
            <h3>Easy Appointments</h3>
            <p>Book your medical appointments in just a few clicks.</p>
          </article>

          <article className="feature-card">
            <Clock />
            <h3>Anytime, Anywhere</h3>
            <p>Access healthcare services whenever you need them.</p>
          </article>

          <article className="feature-card">
            <ShieldCheck />
            <h3>Trusted Doctors</h3>
            <p>Connect with healthcare professionals you can trust.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export default Home;
