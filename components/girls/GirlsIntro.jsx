import Container from "../ui/Container";
import { Camera, Heart, Star } from "lucide-react";

const introItems = [
    {
        icon: Camera,
        title: "Captured moments",
        description: "Photos and videos from our everyday life.",
    },
    {
        icon: Heart,
        title: "Shared stories",
        description: "Little stories and moments worth sharing.",
    },
    {
        icon: Star,
        title: "Our own corner",
        description: "A place that feels a little more like us.",
    },
];

export default function GirlsIntro() {
    return (
        <section className="girls-intro section">
            <Container>
                <div className="girls-intro-heading">
                    <span className="section-eyebrow">
                        Welcome to the girls&apos; side
                    </span>

                    <h2 className="section-title">
                        A space to be
                        <br />
                        <span>ourselves.</span>
                    </h2>

                    <p>
                        Not everything needs a big story. Sometimes,
                        the smallest moments are the ones we want to keep.
                        This is a little place for all of that.
                    </p>
                </div>

                <div className="girls-intro-grid">
                    {introItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article className="girls-intro-item" key={item.title}>
                                <div className="girls-intro-icon">
                                    <Icon size={21} />
                                </div>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}