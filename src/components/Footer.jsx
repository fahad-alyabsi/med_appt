import './Footer.css';
import { HeartPulse, Mail, Phone } from 'lucide-react';
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>
            <HeartPulse size={23} />
            StayHealthy
          </h3>
          <p>Healthcare made accessible to everyone.</p>
        </div>

        <div className="footer-contact">
          <p><Mail size={16} /> support@stayhealthy.com</p>
          <p><Phone size={16} /> +1 234 567 890</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} StayHealthy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;