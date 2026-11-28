import Link from "next/link";
import Container from "../ui/Container";
import { ArrowUpRight, Heart } from "lucide-react";

export default function GirlsClosing() {
  return (
    <section className="girls-closing">
      <Container>
        <div className="girls-closing-card">
          <span className="girls-closing-decoration girls-closing-left">
            ✿
          </span>

          <span className="girls-closing-decoration girls-closing-right">
            ♡
          </span>

          <span className="section-eyebrow">
            A little reminder
          </span>

          <h2>
            Keep the moments,
            <br />
            keep the memories.
          </h2>

          <p>
            Every photo, every laugh, and every little story
            deserves a place to stay.
          </p>

          <Link
            href="/archive"
            className="button button-primary button-lg"
          >
            Visit our archive
            <ArrowUpRight size={18} />
          </Link>

          <div className="girls-closing-note">
            <Heart size={14} fill="currentColor" />
            <span>With love, from the girls.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}