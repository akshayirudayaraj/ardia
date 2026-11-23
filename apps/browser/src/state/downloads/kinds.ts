export type DownloadKind = "all" | "image" | "video" | "audio" | "document" | "archive" | "other";

const KINDS: Record<Exclude<DownloadKind, "all" | "other">, readonly string[]> = {
  image: ["png", "jpg", "jpeg", "gif", "webp", "heic", "svg", "avif", "bmp", "tiff", "ico"],
  video: ["mp4", "mov", "mkv", "webm", "avi", "m4v"],
  audio: ["mp3", "m4a", "wav", "flac", "aac", "ogg", "aiff"],
  document: ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "md", "csv", "rtf", "pages", "numbers", "key", "epub", "json", "html"],
  archive: ["zip", "dmg", "pkg", "tar", "gz", "tgz", "rar", "7z", "bz2", "xz", "iso"],
};

export function downloadKind(filename: string): Exclude<DownloadKind, "all"> {
  const ext = /\.([a-z0-9]+)$/i.exec(filename.trim())?.[1]?.toLowerCase() ?? "";
  for (const kind of Object.keys(KINDS) as (keyof typeof KINDS)[]) if (KINDS[kind].includes(ext)) return kind;
  return "other";
}

export const ofDownloadKind = (filename: string, kind: DownloadKind): boolean => kind === "all" || downloadKind(filename) === kind;
