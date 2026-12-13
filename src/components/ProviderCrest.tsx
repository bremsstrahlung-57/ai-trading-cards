import type { ProviderId } from "@/types/model";
import { PROVIDER_THEMES } from "@/lib/model-utils";

interface ProviderCrestProps {
  provider: ProviderId;
  size?: number;
}

export function ProviderCrest({ provider, size = 18 }: ProviderCrestProps) {
  const theme = PROVIDER_THEMES[provider];
  const color = theme?.accent ?? "#94a3b8";

  switch (provider) {
    case "openai":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
          <path
            d="M12 5.5L17.6 8.75V15.25L12 18.5L6.4 15.25V8.75L12 5.5Z"
            stroke={color}
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="2.2" fill={color} />
        </svg>
      );
    case "anthropic":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9.5 4.5L4 19.5H7.2L8.5 15.8H13.5L14.8 19.5H18L12.5 4.5H9.5Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M15.5 4.5L20.5 19.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "google":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3C13.2 8.2 15.8 10.8 21 12C15.8 13.2 13.2 15.8 12 21C10.8 15.8 8.2 13.2 3 12C8.2 10.8 10.8 8.2 12 3Z"
            fill={color}
            fillOpacity="0.25"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "meta":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 14.5C4 10.5 6.2 7.5 8.5 7.5C10.8 7.5 12 10.2 12 12C12 13.8 13.2 16.5 15.5 16.5C17.8 16.5 20 13.5 20 9.5C20 7.2 18.2 6 16.2 6C13.8 6 12 9 12 12C12 15 10.2 18 7.8 18C5.8 18 4 16.8 4 14.5Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "deepseek":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 13C7 7.5 14.5 6 20 10C17 15.5 11 18.5 4 13Z"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="11" r="1.4" fill={color} />
        </svg>
      );
    case "qwen":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="4" stroke={color} strokeWidth="1.7" />
          <path d="M13 13L18 18" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="11.5" cy="11.5" r="3" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case "x-ai":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 5L19 19M19 5L5 19" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "mistral":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="4" height="4" fill="#fbbf24" />
          <rect x="16" y="5" width="4" height="4" fill="#fbbf24" />
          <rect x="4" y="10" width="8" height="4" fill="#f97316" />
          <rect x="12" y="10" width="8" height="4" fill="#f97316" />
          <rect x="4" y="15" width="4" height="4" fill="#ef4444" />
          <rect x="10" y="15" width="4" height="4" fill="#ef4444" />
          <rect x="16" y="15" width="4" height="4" fill="#ef4444" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon
            points="12,3 20.5,8 20.5,16 12,21 3.5,16 3.5,8"
            fill={color}
            fillOpacity="0.2"
            stroke={color}
            strokeWidth="1.7"
          />
          <circle cx="12" cy="12" r="2.2" fill={color} />
        </svg>
      );
  }
}
