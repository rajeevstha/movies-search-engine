import { Link } from "react-router-dom";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Link to="/">Movies App</Link>
      </div>
      <div className="footer-links">
        <div className="footer-brand">Movies App</div>
        <div className="footer-copy">
          © {new Date().getFullYear()} Movies App
        </div>
      </div>
    </footer>
  );
}

export default Footer;
