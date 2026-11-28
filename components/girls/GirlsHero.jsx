import Link from "next/link";
import { ArrowDown, ArrowLeft, Sparkles } from "lucide-react";
import Container from "../ui/Container";

export default function GirlsHero() {
    return (
        <section className="girls-hero">
            <Container>
                <Link href="/" className="girls-back-link">
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

                <div className="girls-hero-grid">
                    <div className="girls-hero-content">
                        <div className="girls-eyebrow">
                            <Sparkles size={15} />
                            <span>A little corner of TI 1A</span>
                        </div>

                        <h1 className="girls-hero-title">
                            Her stories,
                            <br />
                            <span>her little world.</span>
                        </h1>

                        <p className="girls-hero-description">
                            A space for the girls to share their moments,
                            random stories, favorite memories, and everything
                            in between.
                        </p>

                        <Link
                            href="#girls-collections"
                            className="button button-primary button-lg"
                        >
                            Explore our space
                            <ArrowDown size={17} />
                        </Link>

                        <div className="girls-hero-caption">
                            <span>♡</span>
                            <p>Little things, lovely memories.</p>
                        </div>
                    </div>

                    <div className="girls-hero-art">
                        <div className="girls-art-circle"></div>

                        <div className="girls-art-card girls-art-card-main">
                            <div className="girls-art-photo">
                                <span className="girls-art-emoji">🌷</span>
                                <span className="girls-art-label">GIRLS&apos; DIARY</span>
                            </div>
                            <p>the girls&apos; corner ♡</p>
                        </div>

                        <div className="girls-art-card girls-art-card-small">
                            <div className="girls-art-small-content">
                                <span>sweet</span>
                                <span>memories</span>
                                <span>✿</span>
                            </div>
                        </div>

                        <span className="girls-art-sticker girls-sticker-one">
                            just us ♡
                        </span>

                        <span className="girls-art-sticker girls-sticker-two">
                            ✿
                        </span>

                        <span className="girls-art-sticker girls-sticker-three">
                            1A
                        </span>
                    </div>
                </div>
            </Container>
        </section>
    );
}