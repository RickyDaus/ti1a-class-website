import Link from "next/link";
import Container from "../ui/Container";
import { ArrowUpRight } from "lucide-react";

const memories = [
  {
    title: "Little moments",
    category: "PHOTO DUMP",
    date: "A collection of random days",
    className: "memory-card-one",
    emoji: "📷",
  },
  {
    title: "Together",
    category: "CLASS MOMENT",
    date: "Somewhere in our journey",
    className: "memory-card-two",
    emoji: "🫶",
  },
  {
    title: "Unfiltered",
    category: "RANDOM",
    date: "The moments between moments",
    className: "memory-card-three",
    emoji: "✨",
  },
];

export default function MemorySection() {
  return (
    <section className="memory-section section">
      <Container>
        <div className="section-header memory-header">
          <div>
            <span className="section-eyebrow">Collected moments</span>

            <h2 className="section-title">
              A few things
              <br />
              worth remembering.
            </h2>
          </div>

          <Link href="/archive" className="text-link">
            View all memories
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="memory-grid">
          {memories.map((memory) => (
            <Link
              href="/archive"
              key={memory.title}
              className={`memory-card ${memory.className}`}
            >
              <div className="memory-card-visual">
                <span className="memory-emoji">
                  {memory.emoji}
                </span>

                <span className="memory-visual-caption">
                  A MEMORY TO KEEP
                </span>
              </div>

              <div className="memory-card-info">
                <div>
                  <span className="memory-category">
                    {memory.category}
                  </span>

                  <h3>{memory.title}</h3>

                  <p>{memory.date}</p>
                </div>

                <div className="memory-arrow">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <p className="memory-note">
          These are just placeholders for now. The real memories
          are still waiting to be added.
        </p>
      </Container>
    </section>
  );
}