export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <a href="/MyResume.pdf" target="_blank" rel="noopener noreferrer" className="link">Resume</a>
        <a href="https://github.com/danny-tle" target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
        <a href="https://www.linkedin.com/in/dannyle4/" target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
      </div>
      <span className="footer-note">© {new Date().getFullYear()} Danny Le</span>
    </footer>
  );
}
