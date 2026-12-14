const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const address = process.env.SITE_URL || (domain && `https://${domain}`);
export const siteUrl = new URL(address || "http://localhost:3000");

if (!["https:", "http:"].includes(siteUrl.protocol) || siteUrl.href !== siteUrl.origin + "/") {
  throw new Error("SITE_URL must be an HTTP or HTTPS origin without a path, query or credentials.");
}

export const indexable = Boolean(address) &&
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  !["localhost", "127.0.0.1", "[::1]"].includes(siteUrl.hostname);

export const title = "ModelDex — AI Model Trading Cards & Comparison";
export const description =
  "Explore AI models as trading cards, browse their release timeline and compare up to three models by benchmarks, context window, capabilities and API pricing.";
