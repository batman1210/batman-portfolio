import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov"]);

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  // Sanitise slug — only alphanumeric + hyphens
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ images: [], video: null });
  }

  const dir = path.join(process.cwd(), "public", "images", "heroes", slug);

  if (!fs.existsSync(dir)) {
    return NextResponse.json({ images: [], video: null });
  }

  const files = fs.readdirSync(dir);
  const images: string[] = [];
  let video: string | null = null;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (IMAGE_EXTS.has(ext)) {
      images.push(`/images/heroes/${slug}/${file}`);
    } else if (VIDEO_EXTS.has(ext) && !video) {
      video = `/images/heroes/${slug}/${file}`;
    }
  }

  // Sort images alphabetically for consistent order
  images.sort();

  return NextResponse.json({ images, video });
}
