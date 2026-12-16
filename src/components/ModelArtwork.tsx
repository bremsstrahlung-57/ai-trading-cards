import Image from "next/image";
import type { AiModelCard, ProviderId } from "@/types/model";

const logoFormats: Partial<Record<ProviderId, string>> = {
  inclusionai: "svg",
  stepfun: "svg",
  liquid: "svg",
  upstage: "avif",
};

export function ProviderLogo({ model, size }: { model: AiModelCard; size: number }) {
  const isAvatar = ["tencent", "xiaomi", "thinkingmachines", "ifm", "reflection"].includes(model.provider);
  return (
    <Image
      src={`/logos/${model.provider}.${logoFormats[model.provider] ?? "png"}`}
      alt={model.providerLabel}
      className={isAvatar ? "provider-avatar" : undefined}
      data-provider={model.provider}
      width={size}
      height={size}
      unoptimized
    />
  );
}

export function ModelArtwork({ model }: { model: AiModelCard }) {
  const phase = Number(model.cardNumber) % 5;
  return (
    <div className="card-portrait">
      <svg viewBox="-200 -110 400 220" aria-hidden="true">
        {model.originTitle ? (
          <g className="origin-orbit" fill="none" stroke="currentColor">
            <circle r="88" />
            <circle r="95" strokeDasharray="1 4" strokeWidth="4" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 30})`} d="M-15 -58 L0 -104 L15 -58 L0 -70 Z" />
            ))}
          </g>
        ) : (
          <g transform={`rotate(${phase * 9 - 18})`} fill="none" stroke="currentColor" strokeWidth=".85">
            {Array.from({ length: 44 }, (_, i) => (
              <ellipse key={i} rx={172 - i * 2.2} ry={32 + i * 1.45}
                transform={`rotate(${(i - 22) * (phase + 2) * .34})`} />
            ))}
          </g>
        )}
        <g fill="currentColor">
          <path d="M-143 -89 Q-142 -66 -125 -65 Q-142 -63 -143 -41 Q-145 -63 -161 -65 Q-145 -66 -143 -89Z" />
          <path d="M139 27 Q140 59 165 60 Q140 61 139 93 Q137 61 113 60 Q137 59 139 27Z" />
        </g>
      </svg>
      <span className="card-portrait-logo"><ProviderLogo model={model} size={76} /></span>
    </div>
  );
}
