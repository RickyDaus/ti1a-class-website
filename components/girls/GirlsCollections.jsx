import Link from "next/link";
import Container from "../ui/Container";
import {
  ArrowUpRight,
  Video,
  Camera,
  Film,
  Images,
} from "lucide-react";

const collections = [
  {
    title: "TikTok Videos",
    description: "Funny clips, trends, and videos we made together.",
    label: "01 / VIDEOS",
    icon: Video,
    className: "collection-tiktok",
  },
  {
    title: "Live Photos",
    description: "Tiny moments that feel even more special in motion.",
    label: "02 / SNAPSHOTS",
    icon: Camera,
    className: "collection-live",
  },
  {
    title: "Vlogs",
    description: "Little diaries from activities and everyday life.",
    label: "03 / VIDEO DIARY",
    icon: Film,
    className: "collection-vlogs",
  },
  {
    title: "Photo Dumps",
    description: "A random collection of pictures worth keeping.",
    label: "04 / PHOTOS",
    icon: Images,
    className: "collection-dumps",
  },
];

export default function GirlsCollections() {
  return (
    <section
      id="girls-collections"
      className="girls-collections section"
    >
      <Container>
        <div className="girls-collections-heading">
          <span className="section-eyebrow">
            Pick your favorite
          </span>

          <h2 className="section-title">
            Our little
            <br />
            <span>collections.</span>
          </h2>

          <p>
            Different formats, different memories.
            Everything has a place here.
          </p>
        </div>

        <div className="girls-collections-grid">
          {collections.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href="/archive"
                key={item.title}
                className={`girls-collection-card ${item.className}`}
              >
                <div className="girls-collection-top">
                  <span>{item.label}</span>

                  <div className="girls-collection-arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="girls-collection-icon">
                  <Icon size={27} strokeWidth={1.6} />
                </div>

                <div className="girls-collection-bottom">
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