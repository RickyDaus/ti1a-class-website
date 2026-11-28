import Link from "next/link";
import Container from "../ui/Container";
import { ArrowUpRight, Heart } from "lucide-react";

export default function ClosingSection() {
  return (
    <section className="closing-section">
      <Container>
        <div className="closing-card">
          <div className="closing-decoration closing-decoration-one">
            ✳
          </div>

          <div className="closing-decoration closing-decoration-two">
            ♡
          </div>

          <span className="section-eyebrow closing-eyebrow">
            Before you go
          </span>

          <h2>
            Every moment
            <br />
            has a story.
          </h2>

          <p>
            And this is where ours lives.
            Come back whenever you want to remember.
          </p>

          <Link href="/archive" className="button button-primary button-lg">
            Explore the archive
            <ArrowUpRight size={18} />
          </Link>

          <div className="closing-bottom-note">
            <Heart size={14} fill="currentColor" />
            <span>TI 1A, with love.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}