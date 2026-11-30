import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import Container from "../ui/Container";
import { galleryPhotos as fallbackGallery } from "../../data/gallery";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

/**
 * @param {{ photos?: Array<any>, featuredMemory?: any }} props
 */
export default function MemorySection({ photos = [], featuredMemory = null }) {
  const previewPhotos =
    photos.length > 0
      ? photos.slice(0, 6)
      : fallbackGallery.slice(0, 6).map((item) => ({
          id: item.id,
          caption: item.title,
          image_path: "",
          sample: true,
        }));

  const featuredUrl = featuredMemory?.image_path
    ? getPublicPhotoUrl(featuredMemory.image_path)
    : null;

  return (
    <section className="py-8 md:py-10 border-t-[1.5px] border-ink">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 border-[1.5px] border-ink bg-ink text-surface-card rounded">
                [ 02 ]
              </span>
              <h2 className="font-display text-2xl md:text-[28px] font-bold text-ink">
                Gallery Kelas
              </h2>
            </div>
            <p className="text-sm md:text-base text-ink-muted">
              Foto-foto kebersamaan satu kelas TI 1A selama semester berjalan.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-ink hover:underline"
          >
            <span>Lihat semua foto</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {featuredMemory && (
          <div className="mb-5 bg-surface-card border-[1.5px] border-ink rounded-xl p-3.5 flex flex-col sm:flex-row items-center gap-4 shadow-[2px_2px_0px_#14171F]">
            <div className="w-full sm:w-44 h-28 shrink-0 bg-[#D9DBD5] border-[1.5px] border-ink rounded-lg overflow-hidden flex items-center justify-center">
              {featuredUrl ? (
                <Image
                  src={featuredUrl}
                  alt={featuredMemory.alt || "Featured memory kelas TI 1A"}
                  width={360}
                  height={240}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-mono text-[10px] font-bold text-ink-muted uppercase">
                  FOTO CONTOH
                </span>
              )}
            </div>
            <div className="flex-1 text-left">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-marker-highlight border border-ink rounded">
                FEATURED MEMORY
              </span>
              <p className="font-display text-lg font-bold text-ink mt-1.5">
                {featuredMemory.caption || "Momen Awal Semester 1"}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {previewPhotos.map((photo, idx) => {
            const publicUrl = photo.image_path
              ? getPublicPhotoUrl(photo.image_path)
              : null;

            return (
              <Link
                key={photo.id}
                href="/gallery"
                className={`bg-surface-card border-[1.5px] border-ink rounded-lg p-2 flex flex-col justify-between group hover:-translate-y-0.5 transition-transform ${
                  idx === 2 ? "rotate-1" : ""
                }`}
              >
                <div className="w-full aspect-square bg-[#D9DBD5] border-[1.5px] border-ink rounded overflow-hidden flex flex-col items-center justify-center text-center mb-2">
                  {publicUrl ? (
                    <Image
                      src={publicUrl}
                      alt={photo.caption || "Foto kebersamaan kelas TI 1A"}
                      width={photo.width || 400}
                      height={photo.height || 400}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-2 flex flex-col items-center justify-center">
                      <ImageIcon size={20} className="text-ink-muted mb-1" />
                      <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-surface-card border border-ink/40 rounded text-ink-muted uppercase">
                        FOTO CONTOH
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-1 px-0.5">
                  <span className="font-mono text-[9px] font-bold text-ink-muted">
                    [ {String(idx + 1).padStart(2, "0")} ]
                  </span>
                  <span className="text-[11px] font-bold text-ink truncate">
                    {photo.caption || "Foto TI 1A"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
