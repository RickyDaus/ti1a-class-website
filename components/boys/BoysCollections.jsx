import Link from "next/link";
import Container from "../ui/Container";
import {
  ArrowUpRight,
  Images,
  Video,
  Film,
  MessageSquare,
} from "lucide-react";

const collections = [
  {
    title: "Photo Dump",
    description:
      "A collection of snapshots from our everyday moments.",
    label: "01 / PHOTOS",
    icon: Images,
    className: "boys-collection-photo",
  },
  {
    title: "Videos",
    description:
      "Short clips, funny scenes, and moments in motion.",
    label: "02 / VIDEOS",
    icon: Video,
    className: "boys-collection-video",
  },
  {
    title: "Vlogs",
    description:
      "A closer look at activities and experiences.",
    label: "03 / DIARY",
    icon: Film,
    className: "boys-collection-vlog",
  },
  {
    title: "Random Stories",
    description:
      "The unexpected things that are still worth sharing.",
    label: "04 / RANDOM",
    icon: MessageSquare,
    className: "boys-collection-random",
  },
];

export default function BoysCollections() {
  return (
    <section
      id="boys-collections"
      className="boys-collections section"
    >
      <Container>
        <div className="boys-collections-heading">
          <span className="section-eyebrow">
            Browse the collection
          </span>

          <h2 className="section-title">
            Pick a category.
            <br />
            <span>See what&apos;s inside.</span>
          </h2>

          <p>
            Different formats, different stories.
            Find something interesting to explore.
          </p>
        </div>

        <div className="boys-collections-grid">
          {collections.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href="/archive"
                className={`boys-collection-card ${item.className}`}
                key={item.title}
              >
                <div className="boys-collection-top">
                  <span>{item.label}</span>

                  <div className="boys-collection-arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="boys-collection-icon">
                  <Icon size={26} strokeWidth={1.6} />
                </div>

                <div className="boys-collection-bottom">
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