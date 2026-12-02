import { Suspense } from "react";
import BiodataClient from "../../components/biodata/BiodataClient";
import { getBiodataStudents } from "../../lib/supabase/queries";
import { students as sampleStudents } from "../../data/students";

export const metadata = {
  title: "Biodata Mahasiswa & Website Pribadi — TI 1A UHAMKA",
  description:
    "Direktori biodata mahasiswa TI 1A UHAMKA beserta tautan langsung ke website pribadi masing-masing.",
};

async function BiodataContent() {
  const dbStudents = await getBiodataStudents();
  const activeStudents =
    dbStudents && dbStudents.length > 0 ? dbStudents : sampleStudents;

  return <BiodataClient initialStudents={activeStudents} />;
}

export default function BiodataPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-10 font-mono text-xs uppercase">
          Memuat Biodata Mahasiswa...
        </div>
      }
    >
      <BiodataContent />
    </Suspense>
  );
}
