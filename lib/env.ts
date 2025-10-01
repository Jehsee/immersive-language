const requiredServerEnv = [
  "NEXTAUTH_URL",
  "NEXTAUTH_SECRET",
  "GITHUB_ID",
  "GITHUB_SECRET",
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
] as const;

type ServerEnv = {
  [Key in (typeof requiredServerEnv)[number]]: string;
};

const serverEnv = requiredServerEnv.reduce<Partial<ServerEnv>>(
  (acc, key) => {
    const value = process.env[key];
    if (typeof value === "undefined" || value.length === 0) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`Environment variable ${key} is not set.`);
      }
      return acc;
    }
    acc[key] = value;
    return acc;
  },
  {}
);

export function getServerEnv(): ServerEnv {
  const missingKeys = requiredServerEnv.filter(
    (key) => !serverEnv[key]
  );

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingKeys.join(", ")}`
    );
  }

  return serverEnv as ServerEnv;
}

export const publicEnv = {
  muxPlaybackId: process.env.NEXT_PUBLIC_MUX_PLAYBACK_ID,
};


