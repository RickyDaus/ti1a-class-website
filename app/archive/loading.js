export default function Loading() {
  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-12">
      <div className="zine-card p-6 inline-flex items-center gap-3">
        <span className="w-3 h-3 rounded-full bg-accent-girls animate-pulse" />
        <span className="font-mono text-xs uppercase tracking-wider font-bold text-ink">
          Memuat arsip TI 1A...
        </span>
      </div>
    </div>
  );
}
