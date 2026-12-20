const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home">
          JP<span>.</span>
        </a>

        <p>© {currentYear} Jagrati Pal · Built with curiosity.</p>

        <a className="back-top" href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
