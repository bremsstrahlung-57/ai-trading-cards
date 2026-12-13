import Image from "next/image";
import type { AiModelCard } from "@/types/model";

export function ModelArtwork({ model }: { model: AiModelCard }) {
  return (
    <span className="card-portrait" data-provider={model.provider}>
      <span className="card-portrait-logo">
        <Image
          src={`/logos/${model.provider}.png`}
          alt={`${model.providerLabel} logo`}
          width={104}
          height={104}
          unoptimized
        />
      </span>
      <span className="card-portrait-meta">
        <span>{model.year}{model.isOpenWeight && " · Open weight"}</span>
        <span>{model.powerRating} PWR</span>
      </span>
    </span>
  );
}
