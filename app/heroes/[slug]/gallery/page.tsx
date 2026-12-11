import { notFound } from "next/navigation";
import { heroes } from "@/lib/heroes";
import HeroGalleryClient from "./gallery-client";

export function generateStaticParams() {
  return heroes.map((h) => ({ slug: h.slug }));
}

export default async function HeroGalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hero = heroes.find((h) => h.slug === slug);
  if (!hero) notFound();

  return <HeroGalleryClient hero={hero} />;
}
