export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "youtube";
export type SocialLink = { platform: SocialPlatform; url?: string };
type SocialEnvironmentKey =
  | "NEXT_PUBLIC_SHOL_FACEBOOK_URL"
  | "NEXT_PUBLIC_SHOL_INSTAGRAM_URL"
  | "NEXT_PUBLIC_SHOL_LINKEDIN_URL"
  | "NEXT_PUBLIC_SHOL_YOUTUBE_URL";

type SocialProfile = {
  platform: SocialPlatform;
  environmentKey: SocialEnvironmentKey;
  allowedHosts: readonly string[];
};

const profiles: readonly SocialProfile[] = [
  {
    platform: "facebook",
    environmentKey: "NEXT_PUBLIC_SHOL_FACEBOOK_URL",
    allowedHosts: ["facebook.com", "www.facebook.com", "m.facebook.com"],
  },
  {
    platform: "instagram",
    environmentKey: "NEXT_PUBLIC_SHOL_INSTAGRAM_URL",
    allowedHosts: ["instagram.com", "www.instagram.com"],
  },
  {
    platform: "linkedin",
    environmentKey: "NEXT_PUBLIC_SHOL_LINKEDIN_URL",
    allowedHosts: ["linkedin.com", "www.linkedin.com"],
  },
  {
    platform: "youtube",
    environmentKey: "NEXT_PUBLIC_SHOL_YOUTUBE_URL",
    allowedHosts: ["youtube.com", "www.youtube.com", "youtu.be"],
  },
];

function getSocialUrl(profile: SocialProfile): string | undefined {
  const configuredUrl = process.env[profile.environmentKey];
  if (!configuredUrl) return undefined;

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error(`${profile.environmentKey} must be an absolute HTTPS ${profile.platform} URL.`);
  }

  if (url.protocol !== "https:" || !profile.allowedHosts.includes(url.hostname) || url.pathname === "/") {
    throw new Error(`${profile.environmentKey} must use a verified ${profile.platform} account URL.`);
  }

  return url.toString();
}

export const socialLinks: SocialLink[] = profiles.map((profile) => ({
  platform: profile.platform,
  url: getSocialUrl(profile),
}));
