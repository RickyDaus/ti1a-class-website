import { Suspense } from "react";
import GalleryClient from "../../components/gallery/GalleryClient";
import { createClient } from "../../lib/supabase/server";

export const metadata = {
  title: "Gallery Kelas — TI 1A UHAMKA",
  description:
    "Galeri foto kebersamaan satu kelas TI 1A Teknik Informatika UHAMKA.",
};

const PAGE_SIZE = 12;

async function GalleryContent({ searchParams }) {
  const params = await searchParams;
  const rawTag = typeof params?.tag === "string" ? params.tag : "";
  const selectedTags = rawTag
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);

  let initialPhotos = [];
  let initialHasMore = false;
  let tagCounts = [];

  try {
    const supabase = await createClient();

    const { data: allTagRows } = await supabase
      .from("gallery_photos")
      .select("tags");

    const countMap = new Map();
    (allTagRows || []).forEach((row) => {
      (row.tags || []).forEach((t) => {
        const clean = String(t).trim().toLowerCase();
        if (clean) {
          countMap.set(clean, (countMap.get(clean) || 0) + 1);
        }
      });
    });

    tagCounts = Array.from(countMap.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => a.tag.localeCompare(b.tag));

    let photosQuery = supabase
      .from("gallery_photos")
      .select("*")
      .order("created_at", { ascending: false })
      .range(0, PAGE_SIZE);

    if (selectedTags.length > 0) {
      photosQuery = photosQuery.overlaps("tags", selectedTags);
    }

    const { data: rows } = await photosQuery;
    const list = rows || [];
    initialHasMore = list.length > PAGE_SIZE;
    initialPhotos = list.slice(0, PAGE_SIZE);
  } catch {
    initialPhotos = [];
    initialHasMore = false;
    tagCounts = [];
  }

  return (
    <GalleryClient
      initialPhotos={initialPhotos}
      initialHasMore={initialHasMore}
      tagCounts={tagCounts}
      initialSelectedTags={selectedTags}
    />
  );
}

export default function GalleryPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-10 font-mono text-xs uppercase">
          Memuat gallery kelas...
        </div>
      }
    >
      <GalleryContent searchParams={searchParams} />
    </Suspense>
  );
}
