import Link from "next/link";
import { ArrowRight, GraduationCap, Calendar, BookOpen } from "lucide-react";
import Container from "../ui/Container";
import { classInfo } from "../../data/classInfo";

export default function ClassInfoSection() {
  return (
    <section className="py-8 md:py-10 border-t-[1.5px] border-ink">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 border-[1.5px] border-ink bg-surface-card rounded">
              [ 03 ]
            </span>
            <h2 className="font-display text-2xl md:text-[28px] font-bold text-ink">
              Biodata Formal &amp; Info Kelas
            </h2>
          </div>

          <Link
            href="/biodata"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-ink hover:underline"
          >
            <span>Buka Direktori Formal</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-surface-card border-[1.5px] border-ink rounded-lg p-5 shadow-[3px_3px_0px_#14171F] flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-ink text-surface-card border-[1.5px] border-ink">
                  <GraduationCap size={14} />
                  <span>UNTUK DOSEN &amp; KELAS</span>
                </span>
                <span className="font-mono text-[10px] text-ink-muted uppercase">
                  [ CONTOH ]
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-ink mb-2">
                {classInfo.className} · {classInfo.program}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-4">
                {classInfo.faculty}, {classInfo.university}. Halaman biodata
                formal memudahkan dosen memeriksa daftar mahasiswa, NIM, asal
                sekolah, dan kelompok praktikum.
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="font-mono text-[11px] font-bold bg-paper-bg border border-ink px-2 py-1 rounded">
                  {classInfo.totalStudentsLabel}
                </span>
                <span className="font-mono text-[11px] font-medium bg-paper-bg border border-ink/40 text-ink-muted px-2 py-1 rounded">
                  {classInfo.practicumGroupsLabel}
                </span>
              </div>
            </div>

            <Link
              href="/biodata"
              className="w-full min-h-[46px] px-4 rounded-lg bg-ink text-surface-card font-bold text-sm inline-flex items-center justify-center gap-2 border-[1.5px] border-ink hover:bg-ink/90 transition-colors"
            >
              <span>Buka Daftar Biodata Mahasiswa</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {classInfo.notices.map((notice, index) => (
              <div
                key={notice.id}
                className={`bg-surface-card border-[1.5px] border-ink rounded-lg p-4 flex flex-col justify-between ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 bg-paper-bg border border-ink rounded">
                      {index === 0 ? (
                        <BookOpen size={12} />
                      ) : (
                        <Calendar size={12} />
                      )}
                      <span>{notice.tag}</span>
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted uppercase">
                      [ CONTOH ]
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-ink mb-1">
                    {notice.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {notice.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
