import Container from "../ui/Container";
import {
  Users,
  Compass,
  MessageCircle,
} from "lucide-react";

const introItems = [
  {
    icon: Users,
    number: "01",
    title: "Different personalities",
    description:
      "Different characters, different perspectives, one class.",
  },
  {
    icon: Compass,
    number: "02",
    title: "Everyday adventures",
    description:
      "From ordinary days to moments worth remembering.",
  },
  {
    icon: MessageCircle,
    number: "03",
    title: "Stories to share",
    description:
      "Random conversations, funny moments, and shared experiences.",
  },
];

export default function BoysIntro() {
  return (
    <section className="boys-intro section">
      <Container>
        <div className="boys-intro-layout">
          <div className="boys-intro-heading">
            <span className="section-eyebrow">
              Behind the boys&apos; side
            </span>

            <h2 className="section-title">
              Different people,
              <br />
              <span>one story.</span>
            </h2>
          </div>

          <div className="boys-intro-content">
            <p className="boys-intro-description">
              Every person brings something different to the class.
              This space is where we collect some of those moments,
              from the everyday stuff to the unexpected ones.
            </p>

            <div className="boys-intro-list">
              {introItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="boys-intro-item"
                    key={item.number}
                  >
                    <span className="boys-intro-number">
                      {item.number}
                    </span>

                    <div className="boys-intro-icon">
                      <Icon size={20} />
                    </div>

                    <div className="boys-intro-item-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}