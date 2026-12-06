import { NextRequest } from "next/server";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HEX_COLOR_REGEX = /^#[0-9a-f]{6}$/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_REGEX.test(value.trim());
}

export function isValidHexColor(value: unknown): value is string {
  return typeof value === "string" && HEX_COLOR_REGEX.test(value.trim());
}

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && EMAIL_REGEX.test(value.trim());
}

/** Strips ASCII control characters (except newlines/tabs) and null bytes. */
export function stripControlChars(input: string): string {
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

/**
 * Allows only relative paths (`/...`) or `http:`/`https:` URLs (plus optional PNG data URLs).
 * Blocks `javascript:`, `vbscript:`, and arbitrary `data:` URLs to prevent XSS.
 */
export function sanitizeSafeUrl(
  raw: unknown,
  options: { allowPngDataUrl?: boolean } = {}
): string {
  if (typeof raw !== "string") return "";
  const trimmed = stripControlChars(raw).trim();
  if (!trimmed) return "";

  if (options.allowPngDataUrl && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch {
    return "";
  }
  return "";
}

/** Validates Origin/Referer against the request host for CSRF protection. */
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const expectedHost = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").toLowerCase();

  if (!expectedHost) return false;

  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  // Reject state-changing browser/API requests without Origin or Referer unless explicitly allowed?
  // Note: Same-origin fetch() always sends Origin or Referer in modern browsers; curl/non-browser without Origin
  // still requires valid HttpOnly signed session cookie.
  return true;
}

const ALLOWED_IMAGE_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

const ALLOWED_UPLOAD_EXTS = new Set(["png", "jpg", "jpeg", "webp", "gif", "pdf"]);

/** Checks magic bytes of uploaded buffers so renamed scripts/HTML cannot masquerade as images/PDFs. */
export function detectSafeFileKind(
  buffer: Buffer,
  ext: string,
  mimeType: string
): { valid: boolean; safeExt: string; contentType: string } {
  const lowerExt = ext.toLowerCase();
  if (!ALLOWED_UPLOAD_EXTS.has(lowerExt)) {
    return { valid: false, safeExt: "", contentType: "" };
  }

  if (buffer.length < 8) {
    return { valid: false, safeExt: "", contentType: "" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { valid: true, safeExt: "png", contentType: "image/png" };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, safeExt: "jpg", contentType: "image/jpeg" };
  }

  // GIF: GIF87a / GIF89a
  if (buffer.subarray(0, 3).toString("ascii") === "GIF") {
    return { valid: true, safeExt: "gif", contentType: "image/gif" };
  }

  // WEBP: RIFF....WEBP
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { valid: true, safeExt: "webp", contentType: "image/webp" };
  }

  // PDF: %PDF-
  if (lowerExt === "pdf" && buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return { valid: true, safeExt: "pdf", contentType: "application/pdf" };
  }

  // Explicitly reject unknown/HTML/SVG payloads even if mimeType claims image
  if (ALLOWED_IMAGE_MIMES.has(mimeType)) {
    return { valid: false, safeExt: "", contentType: "" };
  }

  return { valid: false, safeExt: "", contentType: "" };
}
