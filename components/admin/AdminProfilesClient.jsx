"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Check,
  X,
  User,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "../../lib/supabase/client";
import {
  ALLOWED_IMAGE_TYPES,
  generateRandomPhotoPath,
  getPublicPhotoUrl,
  resizeImageForUpload,
} from "../../lib/supabase/storage";

const DEFAULT_GIRLS_ANSWERS = [
  { q: "Panggilan", a: "Diisi nanti" },
  { q: "Zodiak", a: "Diisi nanti" },
  { q: "Hobi", a: "Diisi nanti" },
  { q: "Lagu on repeat", a: "Diisi nanti" },
  { q: "Comfort food", a: "Diisi nanti" },
  { q: "Bikin senang kalau...", a: "Diisi nanti" },
  { q: "Bikin bete kalau...", a: "Diisi nanti" },
  { q: "Cita-cita", a: "Diisi nanti" },
  { q: "Pesan buat TI 1A", a: "Diisi nanti" },
];

const DEFAULT_BOYS_ANSWERS = [
  { q: "Panggilan", a: "Diisi nanti" },
  { q: "Hobi", a: "Diisi nanti" },
  { q: "Lagu atau playlist andalan", a: "Diisi nanti" },
  { q: "Cita-cita", a: "Diisi nanti" },
  { q: "Bikin senang kalau...", a: "Diisi nanti" },
  { q: "Bikin bete kalau...", a: "Diisi nanti" },
  { q: "Pesan buat TI 1A", a: "Diisi nanti" },
];

const DEFAULT_BOYS_STATS = [
  { label: "MAIN GAME", value: "-" },
  { label: "ROLE", value: "-" },
  { label: "TIM FAVORIT", value: "-" },
  { label: "POSISI FUTSAL", value: "-" },
  { label: "SETUP", value: "-" },
  { label: "MAKANAN ANDALAN", value: "-" },
];

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function emptyForm(space = "girls") {
  return {
    id: null,
    space,
    nickname: "",
    slug: "",
    photo_path: null,
    tagline: "",
    answers:
      space === "boys"
        ? DEFAULT_BOYS_ANSWERS.map((i) => ({ ...i }))
        : DEFAULT_GIRLS_ANSWERS.map((i) => ({ ...i })),
    stats:
      space === "boys" ? DEFAULT_BOYS_STATS.map((i) => ({ ...i })) : [],
    funfacts: ["Contoh funfact"],
    socialText: "",
    consent: false,
    published: false,
    featured: false,
    sort_order: 0,
    sample: false,
  };
}

export default function AdminProfilesClient({ initialProfiles = [] }) {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [filterSpace, setFilterSpace] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyForm("girls"));
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [deletingProfile, setDeletingProfile] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const visibleProfiles = useMemo(() => {
    if (filterSpace === "all") return profiles;
    return profiles.filter((p) => p.space === filterSpace);
  }, [profiles, filterSpace]);

  function openNew(space) {
    setForm(emptyForm(space));
    setFormOpen(true);
    setStatusMsg(null);
  }

  function openEdit(profile) {
    setForm({
      id: profile.id,
      space: profile.space,
      nickname: profile.nickname || "",
      slug: profile.slug || "",
      photo_path: profile.photo_path || null,
      tagline: profile.tagline || "",
      answers:
        Array.isArray(profile.answers) && profile.answers.length > 0
          ? profile.answers.map((a) => ({ q: a.q || "", a: a.a || "" }))
          : [],
      stats:
        Array.isArray(profile.stats) && profile.stats.length > 0
          ? profile.stats.map((s) => ({ label: s.label || "", value: s.value || "" }))
          : [],
      funfacts:
        Array.isArray(profile.funfacts) && profile.funfacts.length > 0
          ? [...profile.funfacts]
          : [""],
      socialText:
        typeof profile.social === "string"
          ? profile.social
          : profile.social?.handle || "",
      consent: Boolean(profile.consent),
      published: Boolean(profile.published),
      featured: Boolean(profile.featured),
      sort_order: Number(profile.sort_order) || 0,
      sample: Boolean(profile.sample),
    });
    setFormOpen(true);
    setStatusMsg(null);
  }

  async function handlePhotoUpload(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || uploadingPhoto) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setStatusMsg({
        type: "error",
        text: "Format foto harus JPG, PNG, atau WEBP.",
      });
      return;
    }

    setUploadingPhoto(true);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const { file: resizedFile, mimeType } = await resizeImageForUpload(file);
      const path = generateRandomPhotoPath(`profiles/${form.space}`, mimeType);

      const { error } = await supabase.storage
        .from("photos")
        .upload(path, resizedFile, { contentType: mimeType, upsert: false });

      if (error) throw new Error(error.message);

      setForm((prev) => ({ ...prev, photo_path: path }));
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal mengunggah foto profil: ${err.message}`,
      });
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (saving || uploadingPhoto) return;

    const cleanNickname = form.nickname.trim();
    const cleanSlug = slugify(form.slug || cleanNickname);

    if (!cleanNickname || !cleanSlug) {
      setStatusMsg({
        type: "error",
        text: "Nama panggilan dan slug wajib diisi.",
      });
      return;
    }

    setSaving(true);
    setStatusMsg(null);

    const payload = {
      space: form.space,
      slug: cleanSlug,
      nickname: cleanNickname,
      photo_path: form.photo_path || null,
      tagline: form.tagline.trim(),
      answers: form.answers.filter((item) => item.q.trim() || item.a.trim()),
      stats:
        form.space === "boys"
          ? form.stats.filter((item) => item.label.trim() || item.value.trim())
          : [],
      funfacts: form.funfacts.map((f) => f.trim()).filter(Boolean),
      social: form.socialText.trim()
        ? { handle: form.socialText.trim() }
        : null,
      consent: Boolean(form.consent),
      published: Boolean(form.published),
      featured: Boolean(form.featured),
      sort_order: Number(form.sort_order) || 0,
      sample: Boolean(form.sample),
    };

    try {
      const supabase = createClient();
      if (form.id) {
        const { data: updated, error } = await supabase
          .from("profiles")
          .update(payload)
          .eq("id", form.id)
          .select("*")
          .single();

        if (error) throw new Error(error.message);

        setProfiles((prev) =>
          prev.map((p) => (p.id === form.id ? updated : p))
        );
        setStatusMsg({
          type: "success",
          text: `Profil "${cleanNickname}" berhasil diperbarui.`,
        });
      } else {
        const { data: inserted, error } = await supabase
          .from("profiles")
          .insert(payload)
          .select("*")
          .single();

        if (error) throw new Error(error.message);

        setProfiles((prev) => [inserted, ...prev]);
        setStatusMsg({
          type: "success",
          text: `Profil "${cleanNickname}" berhasil ditambahkan.`,
        });
      }

      setFormOpen(false);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menyimpan profil: ${err.message}`,
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingProfile || deletingBusy) return;
    setDeletingBusy(true);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("profiles")
        .delete()
        .eq("id", deletingProfile.id);

      if (error) throw new Error(error.message);

      if (deletingProfile.photo_path) {
        await supabase.storage
          .from("photos")
          .remove([deletingProfile.photo_path]);
      }

      setProfiles((prev) => prev.filter((p) => p.id !== deletingProfile.id));
      setDeletingProfile(null);
      setStatusMsg({
        type: "success",
        text: "Profil berhasil dihapus.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menghapus profil: ${err.message}`,
      });
    } finally {
      setDeletingBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[3px_3px_0px_#14171F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
            Kelola Tell Me (Girls &amp; Boys)
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Atur profil santai, funfact, stats Boys, persetujuan (consent), dan
            status tayang (published).
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openNew("girls")}
            className="min-h-[42px] px-3.5 rounded-lg bg-girls-pink text-girls-plum border-[1.5px] border-girls-plum font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
          >
            <Plus size={15} />
            <span>Tambah Girls</span>
          </button>
          <button
            type="button"
            onClick={() => openNew("boys")}
            className="min-h-[42px] px-3.5 rounded-lg bg-boys-blue text-white border-[1.5px] border-boys-navy font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
          >
            <Plus size={15} />
            <span>Tambah Boys</span>
          </button>
        </div>
      </header>

      {statusMsg && (
        <div
          role="status"
          className={`p-3.5 rounded-lg border-[1.5px] flex items-start gap-2.5 text-sm font-medium ${
            statusMsg.type === "error"
              ? "border-status-error bg-red-50 text-status-error"
              : "border-ink bg-surface-card text-ink shadow-[2px_2px_0px_#14171F]"
          }`}
        >
          {statusMsg.type === "error" ? (
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {[
          { id: "all", label: `Semua (${profiles.length})` },
          {
            id: "girls",
            label: `Girls (${profiles.filter((p) => p.space === "girls").length})`,
          },
          {
            id: "boys",
            label: `Boys (${profiles.filter((p) => p.space === "boys").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterSpace(tab.id)}
            className={`min-h-[38px] px-3.5 rounded-lg border-[1.5px] border-ink font-mono text-xs font-bold uppercase ${
              filterSpace === tab.id
                ? "bg-ink text-surface-card"
                : "bg-surface-card text-ink hover:bg-paper-bg"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profiles List */}
      {visibleProfiles.length === 0 ? (
        <div className="bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center">
          <p className="font-display text-lg font-bold text-ink">
            Belum ada profil pada daftar ini
          </p>
          <p className="text-sm text-ink-muted mt-1">
            Klik tombol Tambah Girls atau Tambah Boys di atas untuk membuat
            profil baru.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleProfiles.map((p) => {
            const photoUrl = p.photo_path
              ? getPublicPhotoUrl(p.photo_path)
              : null;

            return (
              <article
                key={p.id}
                className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-16 h-20 shrink-0 rounded-lg bg-[#D9DBD5] border-[1.5px] border-ink overflow-hidden flex items-center justify-center">
                    {photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photoUrl}
                        alt={p.nickname}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User size={22} className="text-ink-muted" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span
                        className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                          p.space === "girls"
                            ? "bg-girls-pink text-girls-plum border-girls-plum"
                            : "bg-boys-blue text-white border-boys-navy"
                        }`}
                      >
                        {p.space}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        #{p.sort_order ?? 0}
                      </span>
                      {p.featured && (
                        <span className="font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-marker-highlight border border-ink">
                          FEATURED
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-bold text-ink truncate">
                      {p.nickname}
                    </h2>
                    <p className="font-mono text-[11px] text-ink-muted truncate">
                      /{p.space}/tell-me/{p.slug}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded border ${
                          p.published
                            ? "bg-green-100 border-green-700 text-green-900"
                            : "bg-paper-bg border-ink/30 text-ink-muted"
                        }`}
                      >
                        {p.published ? "Published" : "Draft"}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded border ${
                          p.consent
                            ? "bg-green-100 border-green-700 text-green-900"
                            : "bg-red-50 border-status-error text-status-error"
                        }`}
                      >
                        {p.consent ? "Consent OK" : "Belum Consent"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-ink/15">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="flex-1 min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-marker-highlight"
                  >
                    <Pencil size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingProfile(p)}
                    className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-surface-card text-status-error font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-red-50"
                  >
                    <Trash2 size={13} />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Form profil Tell Me"
          onClick={() => !saving && setFormOpen(false)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] max-h-[90vh] overflow-y-auto flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-ink/20 pb-3">
              <h2 className="font-display text-xl font-bold text-ink">
                {form.id ? "Edit Profil" : "Tambah Profil Baru"} ({form.space})
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() => setFormOpen(false)}
                aria-label="Tutup form"
                className="w-8 h-8 rounded border border-ink flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-4">
              {/* Photo Upload */}
              <div className="flex items-center gap-4 bg-paper-bg p-3 rounded-lg border border-ink/30">
                <div className="w-16 h-20 shrink-0 rounded bg-[#D9DBD5] border border-ink overflow-hidden flex items-center justify-center">
                  {form.photo_path ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getPublicPhotoUrl(form.photo_path)}
                      alt="Pratinjau profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={22} className="text-ink-muted" />
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-marker-highlight">
                    <Upload size={14} />
                    <span>{uploadingPhoto ? "Mengunggah..." : "Upload Foto"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={uploadingPhoto || saving}
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                  {form.photo_path && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, photo_path: null }))
                      }
                      className="min-h-[38px] px-3 rounded-lg border border-ink text-status-error font-mono text-xs font-bold uppercase"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>
              </div>

              {/* Basic Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="prof-nickname"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Nama Panggilan *
                  </label>
                  <input
                    id="prof-nickname"
                    type="text"
                    required
                    disabled={saving}
                    value={form.nickname}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        nickname: val,
                        slug: prev.id ? prev.slug : slugify(val),
                      }));
                    }}
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-slug"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Slug URL *
                  </label>
                  <input
                    id="prof-slug"
                    type="text"
                    required
                    disabled={saving}
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        slug: slugify(e.target.value),
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="prof-tagline"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Tagline Singkat
                  </label>
                  <input
                    id="prof-tagline"
                    type="text"
                    disabled={saving}
                    value={form.tagline}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, tagline: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-social"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Medsos Opsional (jika setuju)
                  </label>
                  <input
                    id="prof-social"
                    type="text"
                    disabled={saving}
                    value={form.socialText}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, socialText: e.target.value }))
                    }
                    placeholder="Contoh: @username"
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-order"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Urutan Tampil (sort_order)
                  </label>
                  <input
                    id="prof-order"
                    type="number"
                    disabled={saving}
                    value={form.sort_order}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        sort_order: Number(e.target.value),
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-4 bg-paper-bg p-3 rounded-lg border border-ink/30 text-sm">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={saving}
                    checked={form.consent}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, consent: e.target.checked }))
                    }
                    className="w-4 h-4 accent-ink"
                  />
                  <span>Consent (Setuju tampil)</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={saving}
                    checked={form.published}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        published: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 accent-ink"
                  />
                  <span>Published</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={saving}
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        featured: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 accent-ink"
                  />
                  <span>Featured (Prioritas Slider)</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={saving}
                    checked={form.sample}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, sample: e.target.checked }))
                    }
                    className="w-4 h-4 accent-ink"
                  />
                  <span>Tandai CONTOH</span>
                </label>
              </div>

              {/* Boys Stats */}
              {form.space === "boys" && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase text-ink">
                      Stats Player Card (Boys)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          stats: [...prev.stats, { label: "", value: "" }],
                        }))
                      }
                      className="font-mono text-[11px] font-bold px-2 py-1 rounded border border-ink bg-paper-bg"
                    >
                      + Tambah Stat
                    </button>
                  </div>
                  {form.stats.map((st, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Label (mis. MAIN GAME)"
                        value={st.label}
                        onChange={(e) => {
                          const next = [...form.stats];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm((prev) => ({ ...prev, stats: next }));
                        }}
                        className="flex-1 h-9 px-2.5 rounded border border-ink bg-paper-bg text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Nilai"
                        value={st.value}
                        onChange={(e) => {
                          const next = [...form.stats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm((prev) => ({ ...prev, stats: next }));
                        }}
                        className="flex-1 h-9 px-2.5 rounded border border-ink bg-paper-bg text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            stats: prev.stats.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label="Hapus baris stat"
                        className="px-2 rounded border border-ink text-status-error"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Answers */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    Pertanyaan &amp; Jawaban (Tell Me)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        answers: [...prev.answers, { q: "", a: "" }],
                      }))
                    }
                    className="font-mono text-[11px] font-bold px-2 py-1 rounded border border-ink bg-paper-bg"
                  >
                    + Tambah Baris
                  </button>
                </div>
                {form.answers.map((ans, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Pertanyaan"
                      value={ans.q}
                      onChange={(e) => {
                        const next = [...form.answers];
                        next[idx] = { ...next[idx], q: e.target.value };
                        setForm((prev) => ({ ...prev, answers: next }));
                      }}
                      className="w-2/5 h-9 px-2.5 rounded border border-ink bg-paper-bg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Jawaban"
                      value={ans.a}
                      onChange={(e) => {
                        const next = [...form.answers];
                        next[idx] = { ...next[idx], a: e.target.value };
                        setForm((prev) => ({ ...prev, answers: next }));
                      }}
                      className="flex-1 h-9 px-2.5 rounded border border-ink bg-paper-bg text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          answers: prev.answers.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Hapus baris tanya-jawab"
                      className="px-2 rounded border border-ink text-status-error"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Funfacts */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    Funfact Tentang Aku
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        funfacts: [...prev.funfacts, ""],
                      }))
                    }
                    className="font-mono text-[11px] font-bold px-2 py-1 rounded border border-ink bg-paper-bg"
                  >
                    + Tambah Funfact
                  </button>
                </div>
                {form.funfacts.map((fact, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Tulis funfact..."
                      value={fact}
                      onChange={(e) => {
                        const next = [...form.funfacts];
                        next[idx] = e.target.value;
                        setForm((prev) => ({ ...prev, funfacts: next }));
                      }}
                      className="flex-1 h-9 px-2.5 rounded border border-ink bg-paper-bg text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          funfacts: prev.funfacts.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Hapus funfact"
                      className="px-2 rounded border border-ink text-status-error"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-ink/20">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setFormOpen(false)}
                  className="min-h-[42px] px-4 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingPhoto}
                  className="min-h-[42px] px-4 rounded-lg border-[1.5px] border-ink bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Check size={14} />
                  <span>{saving ? "Menyimpan..." : "Simpan Profil"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deletingProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi hapus profil"
          onClick={() => !deletingBusy && setDeletingProfile(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#B3261E] flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-bold text-ink">
              Hapus Profil Ini?
            </h3>
            <p className="text-sm text-ink-muted">
              Profil <strong className="text-ink">{deletingProfile.nickname}</strong>{" "}
              akan dihapus permanen.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingProfile(null)}
                className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={handleConfirmDelete}
                className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-status-error text-white font-mono text-xs font-bold uppercase disabled:opacity-60"
              >
                {deletingBusy ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
