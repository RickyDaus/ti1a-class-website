import Link from "next/link";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark">1A</span>

              <span className="brand-text">
                <span className="brand-name">TI 1A</span>
                <span className="brand-caption">
                  Our class, our stories
                </span>
              </span>
            </Link>

            <p className="footer-description">
              A little space for our stories, memories,
              and chaos.
            </p>
          </div>

          <div>
            <h3>Explore</h3>

            <div className="footer-links">
              <Link href="/" className="footer-link">
                Home
              </Link>

              <Link href="/girls" className="footer-link">
                Girls
              </Link>

              <Link href="/boys" className="footer-link">
                Boys
              </Link>

              <Link href="/archive" className="footer-link">
                Archive
              </Link>

              <Link href="/credits" className="footer-link">
                Credits
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} TI 1A UHAMKA.
            Made with memories.
          </p>

          <p>Class Digital Space</p>
        </div>
      </Container>
    </footer>
  );
}
