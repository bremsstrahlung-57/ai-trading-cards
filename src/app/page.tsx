import modelsData from "@/data/models.json";
import type { AiModelCard } from "@/types/model";
import { ModelVaultClient } from "@/components/ModelVaultClient";

export default function HomePage() {
  const models = modelsData as AiModelCard[];
  return <ModelVaultClient models={models} />;
}
