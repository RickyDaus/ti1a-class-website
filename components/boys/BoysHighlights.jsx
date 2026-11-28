import Link from "next/link";
import Container from "../ui/Container";
import {
  ArrowUpRight,
  Gamepad2,
  Camera,
  Coffee,
} from "lucide-react";

const highlights = [
  {
    category: "EVERYDAY",
    title: "The usual chaos",
    description:
      "Little moments from the days we spend together.",
    icon: Coffee,
    tag: "DAY TO DAY",
    className: "boys-highlight-one",
  },
  {
    category: "ACTIVITIES",
    title: "Outside the classroom",
    description:
      "Experiences, activities, and things beyond lectures.",
    icon: Camera,
    tag: "ON THE MOVE",
    className: "boys-highlight-two",
  },
  {
    category: "JUST FOR FUN",
    title: "Game on",
    description:
      "Random fun, shared interests, and friendly competition.",
    icon: Gamepad2,
    tag: "PLAY MODE",
    className: "boys-highlight-three",
  },
];

export default function BoysHighlights() {
  return (
    <section className="boys-highlights section">
      <Container>
        <div className="section-header">
          <div>
            <span className="section-eyebrow">
              A glimpse of our days
            </span>

            <h2 className="section-title">
              The highlights
              <br />
              <span>so far.</span>
            </h2>
          </div>

          <p className="section-header-description">
            Not every moment has to be extraordinary.
            Sometimes the ordinary ones are the best.
          </p>
        </div>

        <div className="boys-highlights-grid">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href="/archive"
                className={`boys-highlight-card ${item.className}`}
                key={item.title}
              >
                <div className="boys-highlight-top">
                  <span>{item.category}</span>

                  <div className="boys-highlight-arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="boys-highlight-visual">
                  <Icon size={45} strokeWidth={1.3} />
                  <span>{item.tag}</span>
                </div>

                <div className="boys-highlight-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}