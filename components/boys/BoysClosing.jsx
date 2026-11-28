import Link from "next/link";
import Container from "../ui/Container";
import { ArrowUpRight, Zap } from "lucide-react";

export default function BoysClosing() {
  return (
    <section className="boys-closing">
      <Container>
        <div className="boys-closing-card">
          <span className="boys-closing-decoration boys-closing-left">
            ✳
          </span>

          <span className="boys-closing-decoration boys-closing-right">
            01
          </span>

          <span className="section-eyebrow">
            That&apos;s our side of the story
          </span>

          <h2>
            No big deal.
            <br />
            Just good memories.
          </h2>

          <p>
            The moments may pass, but the stories stay.
            Here&apos;s to everything we&apos;ve shared.
          </p>

          <Link
            href="/archive"
            className="button button-primary button-lg"
          >
            Explore the archive
            <ArrowUpRight size={18} />
          </Link>

          <div className="boys-closing-note">
            <Zap size={14} />
            <span>TI 1A — Boys&apos; Space</span>
          </div>
        </div>
      </Container>
    </section>
  );
}