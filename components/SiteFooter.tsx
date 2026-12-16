import Hills from "@/components/Hills";

export default function SiteFooter() {
  return (
    <>
    <Hills />
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a href="mailto:dannyle4.contact@gmail.com" className="footer-cta">
          <span className="link">Get in touch</span>
          <span className="footer-cta__arrow" aria-hidden="true">→</span>
        </a>
        <div className="footer-row">
          <div className="footer-links">
            <a href="/MyResume.pdf" target="_blank" rel="noopener noreferrer" className="link">Resume</a>
            <a href="https://github.com/danny-tle" target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            <a href="https://www.linkedin.com/in/dannyle4/" target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
          </div>
          <span className="footer-note">
            <span className="footer-squares" aria-hidden="true">
              <span style={{ background: "var(--red)" }} />
              <span style={{ background: "var(--green)" }} />
              <span style={{ background: "var(--blue)" }} />
            </span>
            © {new Date().getFullYear()} Danny Le
          </span>
        </div>
      </div>
    </footer>
    </>
  );
}
