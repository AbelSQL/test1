import { createClient } from "@/lib/supabase/server";

// The signed-in customer, or null. Checks the session signature, so it's safe for protecting pages.
export async function getCustomer() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) return null;
  const meta = claims.user_metadata ?? {};
  return {
    id: claims.sub,
    email: claims.email,
    name: meta.full_name || meta.name || "",
    provider: claims.app_metadata?.provider ?? "email",
  };
}

// Only allow redirects to pages on this site, never to another website.
export function safeNext(value, fallback = "/account") {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\")
    ? value
    : fallback;
}

// Whether Google sign-in is switched on in Supabase (Authentication > Sign In / Providers).
// The Google button only shows once it is, so customers never reach a dead end.
export async function googleSignInEnabled() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
      next: { revalidate: 300 },
    });
    if (!res.ok) return false;
    return Boolean((await res.json()).external?.google);
  } catch {
    return false;
  }
}
