import modelsData from "@/data/models.json";
import type { AiModelCard } from "@/types/model";
import { ModelVaultClient } from "@/components/ModelVaultClient";
import { description, siteUrl } from "@/lib/site";

export default function HomePage() {
  const models = modelsData as AiModelCard[];
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ModelDex",
    url: siteUrl.href,
    description,
    inLanguage: "en",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }}
      />
      <ModelVaultClient models={models} />
    </>
  );
}
