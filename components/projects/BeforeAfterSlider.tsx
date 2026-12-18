"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

/** Draggable (and keyboard-accessible) before/after comparison slider. */
export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <figure className="relative aspect-[16/9] select-none overflow-hidden rounded-3xl shadow-lg">
      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 900px"
        className="object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        aria-hidden
      >
        <Image
          src={beforeImage}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 900px"
          className="object-cover"
        />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-navy-900/75 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white backdrop-blur">
        Before
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy-900">
        After
      </span>
      <span
        aria-hidden
        className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow"
        style={{ left: `${position}%` }}
      />
      <span
        aria-hidden
        className="bg-signature-gradient absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-navy-900 shadow-lg"
        style={{ left: `${position}%` }}
      >
        <ChevronsLeftRight className="size-6" />
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Before and after comparison slider. ${beforeAlt} versus ${afterAlt}.`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <figcaption className="sr-only">
        {beforeAlt} compared with {afterAlt}. Use the slider to reveal each image.
      </figcaption>
    </figure>
  );
}
