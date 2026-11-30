export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Menghasilkan URL publik untuk objek di bucket Storage "photos".
 */
export function getPublicPhotoUrl(path) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) return null;
  const cleanPath = path.replace(/^\/+/, "");
  return `${baseUrl}/storage/v1/object/public/photos/${cleanPath}`;
}

/**
 * Validasi tipe dan ukuran file sebelum upload.
 */
export function validateImageFile(file) {
  if (!file) {
    return "File gambar tidak ditemukan.";
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Format gambar harus JPG, PNG, atau WEBP.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Ukuran gambar maksimal 5 MB setelah diperkecil.";
  }
  return null;
}

/**
 * Membuat nama file acak berbasis UUID agar nama file asli tidak terekspos.
 */
export function generateRandomPhotoPath(folder, mimeType) {
  const ext =
    mimeType === "image/png"
      ? "png"
      : mimeType === "image/webp"
      ? "webp"
      : "jpg";
  const uuid =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const safeFolder = String(folder || "uploads").replace(/[^a-z0-9/_-]/gi, "");
  return `${safeFolder}/${uuid}.${ext}`;
}

/**
 * Mengecilkan gambar di browser memakai Canvas bawaan (sisi terpanjang ~1600px, kualitas ~0.8)
 * dan mengembalikan File baru beserta dimensi width & height.
 */
export async function resizeImageForUpload(
  file,
  { maxDimension = 1600, quality = 0.8 } = {}
) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Format gambar harus JPG, PNG, atau WEBP.");
  }

  const imageBitmap = await createImageBitmap(file);
  const { width: origW, height: origH } = imageBitmap;

  const scale = Math.min(1, maxDimension / Math.max(origW, origH));
  const targetW = Math.max(1, Math.round(origW * scale));
  const targetH = Math.max(1, Math.round(origH * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(imageBitmap, 0, 0, targetW, targetH);
  imageBitmap.close();

  const outputType =
    file.type === "image/png" ? "image/png" : "image/webp";

  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, outputType, quality)
  );

  if (!blob) {
    throw new Error("Gagal memproses gambar di browser.");
  }

  if (blob.size > MAX_IMAGE_BYTES) {
    throw new Error("Ukuran gambar masih melebihi 5 MB setelah diperkecil.");
  }

  const resizedFile = new File([blob], generateRandomPhotoPath("img", outputType), {
    type: outputType,
  });

  return {
    file: resizedFile,
    width: targetW,
    height: targetH,
    mimeType: outputType,
  };
}
