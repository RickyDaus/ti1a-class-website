import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Heart,
} from "lucide-react";

import Container from "../ui/Container";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <Container>
        <div className="hero-grid">
          {/* Hero Text */}
          <div className="hero-content">
            <div className="hero-eyebrow">
              <Sparkles size={15} />
              <span>Welcome to our little corner</span>
            </div>

            <h1 className="hero-title">
              Our class,
              <br />
              <span>our stories.</span>
            </h1>

            <p className="hero-description">
              A little space for our stories, memories, random moments,
              and everything that makes TI 1A feel like us.
            </p>

            <div className="hero-actions">
              <Link href="/archive" className="button button-primary button-lg">
                Explore our memories
                <ArrowUpRight size={18} />
              </Link>

              <Link href="#about" className="hero-secondary-link">
                Get to know us
                <ArrowDown size={16} />
              </Link>
            </div>

            <div className="hero-note">
              <Heart size={15} fill="currentColor" />
              <span>Made by us, for us.</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="hero-visual">
            <div className="hero-visual-background"></div>

            <div className="hero-photo-card hero-photo-main">
              <div className="hero-photo-placeholder">
                <span className="photo-label">CLASS OF 1A</span>
                <span className="photo-emoji">📸</span>
                <span className="photo-placeholder-text">
                  Our favorite moments
                </span>
              </div>

              <div className="photo-card-caption">
                <span>the beginning of everything ✷</span>
              </div>
            </div>

            <div className="hero-photo-card hero-photo-small">
              <div className="small-photo-content">
                <span>little</span>
                <span>moments</span>
                <span>♡</span>
              </div>
            </div>

            <div className="hero-sticker hero-sticker-top">
              ✷ good times
            </div>

            <div className="hero-sticker hero-sticker-bottom">
              <span>TI</span>
              <span>1A</span>
            </div>

            <div className="hero-decor hero-decor-one">✳</div>
            <div className="hero-decor hero-decor-two">✦</div>
          </div>
        </div>
      </Container>
    </section>
  );
}