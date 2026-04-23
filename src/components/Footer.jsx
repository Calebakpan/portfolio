import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">CA<span>.</span></div>
        <p className="footer-text">
          Caleb Akpan · Fullstack Developer · Lagos, Nigeria
        </p>
        <p className="footer-copy">
          Built with React · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
