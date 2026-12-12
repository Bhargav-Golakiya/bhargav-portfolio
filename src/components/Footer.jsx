export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer role="contentinfo">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo" aria-label="Bhargav Golakiya">
            BG<span className="dot">.</span>
          </div>
          <p className="footer-copy">
            © {year} Bhargav Golakiya. All rights reserved.
          </p>
          <a href="#hero" className="footer-back" aria-label="Scroll back to top">
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
