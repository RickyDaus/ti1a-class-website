import Link from "next/link";
import Container from "../ui/Container";

import {
    ArrowUpRight,
    Heart,
    Camera,
    Sparkles,
    Users,
} from "lucide-react";

const spaces = [
    {
        title: "Girls' Space",
        description:
            "A space for stories, little moments, and the girls' side of the class.",
        href: "/girls",
        label: "01 / GIRLS",
        icon: Heart,
        className: "explore-card-girls",
    },
    {
        title: "Boys' Space",
        description:
            "Their own corner for random things, stories, and everyday moments.",
        href: "/boys",
        label: "02 / BOYS",
        icon: Users,
        className: "explore-card-boys",
    },
    {
        title: "The Archive",
        description:
            "A collection of photos, videos, vlogs, and memories worth keeping.",
        href: "/archive",
        label: "03 / MEMORIES",
        icon: Camera,
        className: "explore-card-archive",
    },
    {
        title: "Fun Facts",
        description:
            "Discover little things, unexpected facts, and fun stories about us.",
        href: "/funfact",
        label: "04 / RANDOM",
        icon: Sparkles,
        className: "explore-card-funfact",
    },
];

export default function ExploreSection() {
    return (
        <section className="explore-section section">
            <Container>
                <div className="section-header">
                    <div>
                        <span className="section-eyebrow">Take a look around</span>

                        <h2 className="section-title">
                            Explore our
                            <br />
                            little spaces.
                        </h2>
                    </div>

                    <p className="section-header-description">
                        Every corner has something different.
                        Pick one and see what&apos;s inside.
                    </p>
                </div>

                <div className="explore-grid">
                    {spaces.map((space) => {
                        const Icon = space.icon;

                        return (
                            <Link
                                href={space.href}
                                className={`explore-card ${space.className}`}
                                key={space.title}
                            >
                                <div className="explore-card-top">
                                    <span className="explore-card-label">
                                        {space.label}
                                    </span>

                                    <div className="explore-card-arrow">
                                        <ArrowUpRight size={19} />
                                    </div>
                                </div>

                                <div className="explore-card-icon">
                                    <Icon size={27} strokeWidth={1.6} />
                                </div>

                                <div className="explore-card-bottom">
                                    <h3>{space.title}</h3>
                                    <p>{space.description}</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}