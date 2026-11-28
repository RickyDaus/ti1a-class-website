import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Zap,
} from "lucide-react";

import Container from "../ui/Container";

export default function BoysHero() {
  return (
    <section className="boys-hero">
      <Container>
        <Link href="/" className="boys-back-link">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="boys-hero-grid">
          <div className="boys-hero-content">
            <div className="boys-eyebrow">
              <Zap size={15} />
              <span>The other side of TI 1A</span>
            </div>

            <h1 className="boys-hero-title">
              No script,
              <br />
              <span>just stories.</span>
            </h1>

            <p className="boys-hero-description">
              Random moments, shared experiences, unexpected
              stories, and everything that makes the boys&apos;
              side of TI 1A what it is.
            </p>

            <div className="boys-hero-actions">
              <Link
                href="#boys-collections"
                className="button button-primary button-lg"
              >
                Explore the space
                <ArrowDown size={17} />
              </Link>

              <Link href="/archive" className="boys-text-link">
                View memories
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="boys-hero-note">
              <span className="boys-note-line"></span>
              <span>Nothing fancy. Just us.</span>
            </div>
          </div>

          <div className="boys-hero-art">
            <div className="boys-art-background"></div>

            <div className="boys-art-main">
              <div className="boys-art-main-visual">
                <span className="boys-art-label">TI 1A / BOYS</span>
                <span className="boys-art-symbol">01</span>
                <span className="boys-art-main-text">
                  THE
                  <br />
                  BOYS
                  <br />
                  CLUB.
                </span>
              </div>

              <div className="boys-art-caption">
                <span>EST. 2026</span>
                <span>OUR SIDE OF THE STORY</span>
              </div>
            </div>

            <div className="boys-art-small">
              <span>GOOD</span>
              <span>VIBES</span>
              <span>ONLY.</span>
            </div>

            <span className="boys-art-sticker boys-sticker-one">
              NO FILTER
            </span>

            <span className="boys-art-sticker boys-sticker-two">
              ✳
            </span>

            <span className="boys-art-sticker boys-sticker-three">
              1A
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}