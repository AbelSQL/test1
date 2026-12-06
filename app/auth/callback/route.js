import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";

// Google sign-in and the email confirmation link both come back here.
export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const next = safeNext(url.searchParams.get("next"));

  // Behind a hosting proxy the request can look like it came to localhost; use the public address.
  const forwardedHost = request.headers.get("x-forwarded-host");
  const origin = forwardedHost && process.env.NODE_ENV === "production" ? `https://${forwardedHost}` : url.origin;

  const supabase = await createClient();
  let error = true;
  if (code) {
    ({ error } = await supabase.auth.exchangeCodeForSession(code));
  } else if (tokenHash && type) {
    ({ error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type }));
  }

  if (!error) return NextResponse.redirect(`${origin}${next}`);
  return NextResponse.redirect(`${origin}/sign-in?error=link`);
}
