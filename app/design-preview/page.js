import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";

export default function DesignPreviewPage() {
  return (
    <div className="preview-page">
      <Container>
        {/* Preview Heading */}
        <section className="preview-hero">
          <span className="eyebrow">
            Phase 02 · Design System
          </span>

          <h1>Our little digital space.</h1>

          <p>
            A shared space for stories, memories,
            moments, and everything that makes TI 1A.
          </p>

          <div className="preview-actions">
            <Button href="/" variant="primary">
              Back to Home
            </Button>

            <Button
              href="/girls"
              variant="secondary"
            >
              Explore Girls
            </Button>
          </div>
        </section>

        {/* Typography */}
        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">
              Typography
            </span>

            <h2>Typography System</h2>

            <p>
              Kombinasi font display dan font body
              untuk menciptakan identitas visual.
            </p>
          </div>

          <div className="card">
            <h1>Heading One</h1>
            <h2>Heading Two</h2>
            <h3>Heading Three</h3>

            <p>
              This is a paragraph. Typography harus
              tetap nyaman dibaca, memiliki hierarchy,
              dan konsisten di seluruh halaman.
            </p>

            <p>
              Small text digunakan untuk caption,
              metadata, dan informasi tambahan.
            </p>
          </div>
        </section>

        {/* Color Palette */}
        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">
              Colors
            </span>

            <h2>Color Palette</h2>

            <p>
              Warna utama website yang akan menjadi
              fondasi visual semua halaman.
            </p>
          </div>

          <div className="preview-grid">
            <div
              className="color-swatch"
              style={{ background: "#F8F5EF" }}
            >
              <p style={{ color: "#28251F" }}>
                Background
              </p>
              <p style={{ color: "#28251F" }}>
                #F8F5EF
              </p>
            </div>

            <div
              className="color-swatch"
              style={{ background: "#28251F" }}
            >
              <p style={{ color: "#FFFFFF" }}>
                Primary Text
              </p>
              <p style={{ color: "#FFFFFF" }}>
                #28251F
              </p>
            </div>

            <div
              className="color-swatch"
              style={{ background: "#C7B8F5" }}
            >
              <p style={{ color: "#28251F" }}>
                Lavender
              </p>
              <p style={{ color: "#28251F" }}>
                #C7B8F5
              </p>
            </div>

            <div
              className="color-swatch"
              style={{ background: "#E9DDFB" }}
            >
              <p style={{ color: "#28251F" }}>
                Soft Purple
              </p>
              <p style={{ color: "#28251F" }}>
                #E9DDFB
              </p>
            </div>

            <div
              className="color-swatch"
              style={{ background: "#E8A9B8" }}
            >
              <p style={{ color: "#28251F" }}>
                Pink Accent
              </p>
              <p style={{ color: "#28251F" }}>
                #E8A9B8
              </p>
            </div>

            <div
              className="color-swatch"
              style={{ background: "#DDD8D0" }}
            >
              <p style={{ color: "#28251F" }}>
                Neutral
              </p>
              <p style={{ color: "#28251F" }}>
                #DDD8D0
              </p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">
              Components
            </span>

            <h2>Buttons</h2>
          </div>

          <div className="card">
            <div className="preview-actions">
              <Button variant="primary">
                Primary
              </Button>

              <Button variant="secondary">
                Secondary
              </Button>

              <Button variant="outline">
                Outline
              </Button>
            </div>

            <div className="preview-spacer" />

            <div className="preview-actions">
              <Button size="sm">
                Small
              </Button>

              <Button size="md">
                Medium
              </Button>

              <Button size="lg">
                Large
              </Button>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">
              Components
            </span>

            <h2>Card Styles</h2>
          </div>

          <div className="preview-grid">
            <div className="card">
              <h3>Default Card</h3>

              <p>
                Card putih dengan border dan shadow
                ringan untuk konten umum.
              </p>
            </div>

            <div className="card card-soft">
              <h3>Lavender Card</h3>

              <p>
                Card accent untuk section yang
                membutuhkan highlight.
              </p>
            </div>

            <div className="card card-pink">
              <h3>Pink Card</h3>

              <p>
                Variasi warna untuk konten yang
                lebih playful.
              </p>
            </div>
          </div>
        </section>

        {/* Responsive Test */}
        <section className="section">
          <div className="card">
            <span className="eyebrow">
              Responsive Test
            </span>

            <h2>Resize your browser.</h2>

            <p>
              Coba buka halaman ini di desktop,
              tablet, dan mobile. Perhatikan perubahan
              navbar, grid, container, dan spacing.
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}
