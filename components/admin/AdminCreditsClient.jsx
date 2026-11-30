"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "../../lib/supabase/client";

function emptyContributorForm() {
  return {
    id: null,
    name: "",
    role: "",
    description: "",
    confirmed: false,
    sort_order: 0,
  };
}

export default function AdminCreditsClient({ initialContributors = [] }) {
  const [contributors, setContributors] = useState(initialContributors);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyContributorForm());
  const [saving, setSaving] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  function openNew() {
    setForm(emptyContributorForm());
    setFormOpen(true);
    setStatusMsg(null);
  }

  function openEdit(c) {
    setForm({
      id: c.id,
      name: c.name || "",
      role: c.role || "",
      description: c.description || "",
      confirmed: Boolean(c.confirmed),
      sort_order: Number(c.sort_order) || 0,
    });
    setFormOpen(true);
    setStatusMsg(null);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (saving) return;

    if (!form.name.trim() || !form.role.trim()) {
      setStatusMsg({
        type: "error",
        text: "Nama dan peran (role) kontributor wajib diisi.",
      });
      return;
    }

    setSaving(true);
    setStatusMsg(null);

    const payload = {
      name: form.name.trim(),
      role: form.role.trim(),
      description: form.description.trim(),
      confirmed: Boolean(form.confirmed),
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      const supabase = createClient();
      if (form.id) {
        const { data: updated, error } = await supabase
          .from("contributors")
          .update(payload)
          .eq("id", form.id)
          .select("*")
          .single();
        if (error) throw new Error(error.message);

        setContributors((prev) =>
          prev.map((c) => (c.id === form.id ? updated : c))
        );
        setStatusMsg({
          type: "success",
          text: `Kontributor "${payload.name}" berhasil diperbarui.`,
        });
      } else {
        const { data: inserted, error } = await supabase
          .from("contributors")
          .insert(payload)
          .select("*")
          .single();
        if (error) throw new Error(error.message);

        setContributors((prev) => [...prev, inserted]);
        setStatusMsg({
          type: "success",
          text: `Kontributor "${payload.name}" berhasil ditambahkan.`,
        });
      }
      setFormOpen(false);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menyimpan kontributor: ${err.message}`,
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingItem || deletingBusy) return;
    setDeletingBusy(true);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("contributors")
        .delete()
        .eq("id", deletingItem.id);
      if (error) throw new Error(error.message);

      setContributors((prev) => prev.filter((c) => c.id !== deletingItem.id));
      setDeletingItem(null);
      setStatusMsg({
        type: "success",
        text: "Kontributor berhasil dihapus.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menghapus kontributor: ${err.message}`,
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
            Kelola Credits / Kontributor
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Atur nama, peran, deskripsi kontribusi, dan status konfirmasi (hanya
            yang confirmed yang tampil di halaman Credits).
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="min-h-[42px] px-4 rounded-lg bg-ink text-surface-card border-[1.5px] border-ink font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 shrink-0"
        >
          <Plus size={15} />
          <span>Tambah Kontributor</span>
        </button>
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

      {contributors.length === 0 ? (
        <div className="bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center">
          <p className="font-display text-lg font-bold text-ink">
            Belum ada data kontributor
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {contributors.map((c) => (
            <div
              key={c.id}
              className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] text-ink-muted">
                    #{c.sort_order ?? 0}
                  </span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                      c.confirmed
                        ? "bg-green-100 border-green-700 text-green-900"
                        : "bg-paper-bg border-ink/30 text-ink-muted"
                    }`}
                  >
                    {c.confirmed ? "Confirmed" : "Belum Dikonfirmasi"}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-ink">
                  {c.name}
                </h2>
                <p className="text-sm font-medium text-ink-muted">{c.role}</p>
                {c.description && (
                  <p className="text-xs text-ink-muted mt-1">{c.description}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(c)}
                  className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:bg-marker-highlight"
                >
                  <Pencil size={13} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeletingItem(c)}
                  className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-surface-card text-status-error font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:bg-red-50"
                >
                  <Trash2 size={13} />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => !saving && setFormOpen(false)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-ink/20 pb-3">
              <h2 className="font-display text-xl font-bold text-ink">
                {form.id ? "Edit Kontributor" : "Tambah Kontributor"}
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() => setFormOpen(false)}
                className="w-8 h-8 rounded border border-ink flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-3">
              <div>
                <label
                  htmlFor="con-name"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Nama *
                </label>
                <input
                  id="con-name"
                  type="text"
                  required
                  disabled={saving}
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="con-role"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Peran (Role) *
                </label>
                <input
                  id="con-role"
                  type="text"
                  required
                  disabled={saving}
                  value={form.role}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, role: e.target.value }))
                  }
                  placeholder="Contoh: Frontend Developer"
                  className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="con-desc"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Deskripsi Kontribusi
                </label>
                <textarea
                  id="con-desc"
                  rows={2}
                  disabled={saving}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full p-2.5 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="con-order"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Urutan Tampil
                </label>
                <input
                  id="con-order"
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

              <label className="inline-flex items-center gap-2 text-sm cursor-pointer pt-1">
                <input
                  type="checkbox"
                  disabled={saving}
                  checked={form.confirmed}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      confirmed: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-ink"
                />
                <span>Confirmed (Tampil ke publik)</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-ink/20">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setFormOpen(false)}
                  className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Check size={14} />
                  <span>{saving ? "Menyimpan..." : "Simpan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Dialog */}
      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => !deletingBusy && setDeletingItem(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#B3261E] flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-bold text-ink">
              Hapus Kontributor?
            </h3>
            <p className="text-sm text-ink-muted">
              Data <strong className="text-ink">{deletingItem.name}</strong> akan
              dihapus permanen.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingItem(null)}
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
