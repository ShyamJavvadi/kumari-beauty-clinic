import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import PageMeta from '../components/PageMeta.jsx';
import './LoginPage.css';

/**
 * Minimal placeholder Admin Login route so the Navbar's Admin Login link
 * navigates to /login cleanly. Connect this to your existing authentication
 * component when integrating into the full project.
 */
export default function LoginPage() {
  return (
    <main id="main-content" className="login-placeholder">
      <PageMeta
        title="Admin Login — Kumari's Beauty Clinic"
        description="Placeholder Admin Login route for Kumari's Beauty Clinic."
        path="/login"
        noIndex
      />
      <div className="login-placeholder__card">
        <img src={logoImg} alt="Kumari's Beauty Clinic Logo" className="login-placeholder__logo" />
        <div className="login-placeholder__badge">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>Admin Login Placeholder</span>
        </div>
        <h1 className="headline-lg">Clinic Administration</h1>
        <p className="body-md">
          This placeholder reserves the <code>/login</code> route requested for Kumari&apos;s
          Beauty Clinic. Your existing Admin Login form and authentication logic can be mounted
          here without modifying the Home Page.
        </p>
        <Link to="/" className="btn btn-primary btn-lg">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Return to Home Page</span>
        </Link>
      </div>
    </main>
  );
}
