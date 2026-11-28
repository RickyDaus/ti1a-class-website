import Link from "next/link";
import Container from "../ui/Container";
import { ArrowUpRight } from "lucide-react";

const featuredItems = [
    {
        id: 1,
        category: "PHOTO DUMP",
        title: "A day to remember",
        description: "Little snapshots from our days together.",
        emoji: "📸",
        className: "girls-featured-one",
    },
    {
        id: 2,
        category: "LITTLE MOMENTS",
        title: "Just being us",
        description: "The random moments that make us smile.",
        emoji: "🌸",
        className: "girls-featured-two",
    },
    {
        id: 3,
        category: "VIDEO DIARY",
        title: "Through our lens",
        description: "Small clips, big memories.",
        emoji: "🎞️",
        className: "girls-featured-three",
    },
];

export default function GirlsFeatured() {
    return (
        <section className="girls-featured section">
            <Container>
                <div className="section-header">
                    <div>
                        <span className="section-eyebrow">
                            A little something
                        </span>

                        <h2 className="section-title">
                            Featured
                            <br />
                            <span>moments.</span>
                        </h2>
                    </div>

                    <p className="section-header-description">
                        A few little highlights from the girls&apos; side.
                        More memories will be added along the way.
                    </p>
                </div>

                <div className="girls-featured-grid">
                    {featuredItems.map((item) => (
                        <Link
                            href="/archive"
                            className={`girls-featured-card ${item.className}`}
                            key={item.id}
                        >
                            <div className="girls-featured-visual">
                                <span className="girls-featured-emoji">
                                    {item.emoji}
                                </span>

                                <span className="girls-featured-visual-label">
                                    TI 1A / GIRLS
                                </span>
                            </div>

                            <div className="girls-featured-info">
                                <span>{item.category}</span>

                                <div className="girls-featured-title-row">
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>

                                    <div className="girls-featured-arrow">
                                        <ArrowUpRight size={18} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}