"use client";

import { TapedPhoto } from "@/components/zine/TapedPhoto";

export function SystemInterfaceCapture({
  id,
  title,
  tape = "pink",
}: {
  id: string;
  title: string;
  tape?: "pink" | "white" | "yellow";
}) {
  return (
    <div>
      <TapedPhoto
        src={`/project-images/${id}.png`}
        alt={`${title} interface`}
        rotate={-1.5}
        aspect="aspect-[16/10]"
        tape={[tape, "white"]}
        fallbackLabel={`Interface capture pending · Ref. ${id}`}
        fallbackClassName="bg-acid text-black"
        objectPosition="top"
        sizes="(max-width: 1024px) 90vw, 560px"
        priority
      />
      <p className="mt-5 font-mono text-[11px] tracking-[0.14em] uppercase">
        Fig. {id} — Interface capture
      </p>
    </div>
  );
}
