import Container from "../ui/Container";
import { Users, BookOpen, Heart } from "lucide-react";

const highlights = [
  {
    icon: Users,
    title: "One class",
    description: "Different personalities, one shared space.",
  },
  {
    icon: BookOpen,
    title: "Learning together",
    description: "Growing through ideas, projects, and experiences.",
  },
  {
    icon: Heart,
    title: "Making memories",
    description: "Collecting moments that deserve to be remembered.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section section">
      <Container>
        <div className="about-grid">
          <div className="about-heading">
            <span className="section-eyebrow">A little introduction</span>

            <h2 className="section-title">
              More than just
              <br />
              <span>a classroom.</span>
            </h2>

            <div className="about-decoration">♡</div>
          </div>

          <div className="about-content">
            <p className="about-description">
              We are TI 1A, a group of students starting our journey
              in the world of technology. This website is our small
              digital space to share stories, celebrate moments,
              and keep the memories we create together.
            </p>

            <div className="about-highlights">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="about-highlight" key={item.title}>
                    <div className="about-highlight-icon">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}