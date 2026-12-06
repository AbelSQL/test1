"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";

// The address this site is being visited on, for links that come back to it.
async function siteOrigin() {
  const h = await headers();
  if (h.get("origin")) return h.get("origin");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

function friendly(error) {
  switch (error?.code) {
    case "invalid_credentials":
      return "That email and password don’t match. Check them and try again.";
    case "email_not_confirmed":
      return "Please confirm your email first. Open the link we sent you, then sign in.";
    case "user_already_exists":
    case "email_exists":
      return "There’s already an account with that email. Try signing in instead.";
    case "weak_password":
      return "Please choose a stronger password: at least 8 characters, mixing letters and numbers.";
    case "email_address_not_authorized":
      return "We can’t send emails to that address yet. Please try Google sign-in, or contact us.";
    case "same_password":
      return "That’s your current password. Please choose a different one.";
    case "reauthentication_needed":
      return "For your security, please sign in again, then change your password.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Too many attempts. Please wait a few minutes and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

export async function signIn(_state, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: friendly(error), email };

  redirect(safeNext(formData.get("next")));
}

export async function signUp(_state, formData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  if (!name || !email) return { error: "Enter your name and email.", name, email };
  if (password.length < 8) return { error: "Your password needs at least 8 characters.", name, email };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
      emailRedirectTo: `${await siteOrigin()}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });
  if (error) return { error: friendly(error), name, email };

  // Email confirmation turned off in Supabase: they're signed in already.
  if (data.session) redirect(next);

  return { sent: email };
}

export async function signInWithGoogle(formData) {
  const next = safeNext(formData.get("next"));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${await siteOrigin()}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  if (error || !data?.url) redirect("/sign-in?error=google");
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

// Step 1 of a password reset: email a link that signs them in and opens /reset-password.
export async function requestPasswordReset(_state, formData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { error: "Enter the email you signed up with." };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/callback?next=/reset-password`,
  });

  // Rate limits and blocked addresses are worth reporting. Otherwise we say the same thing
  // whether or not the account exists, so nobody can use this form to find out who has one.
  if (error && /rate_limit|not_authorized/.test(error.code ?? "")) return { error: friendly(error), email };
  return { sent: email };
}

// Step 2: they're signed in from the link (or already signed in) and choose a new password.
export async function updatePassword(_state, formData) {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 8) return { error: "Your new password needs at least 8 characters." };
  if (password !== confirm) return { error: "The two passwords don’t match. Please type them again." };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { error: "Your reset link has expired. Please ask for a new one." };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: friendly(error) };

  redirect("/account?password=changed");
}
