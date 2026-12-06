import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

// Refreshes the visitor's Supabase session on every request, so it doesn't expire mid-visit.
export async function updateSession(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers ?? {}).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    }
  );

  // Don't put code between createServerClient and getClaims(): it can sign people out at random.
  const { data } = await supabase.auth.getClaims();

  // The account page needs a signed-in customer. The page checks again itself.
  // (/reset-password does its own check, so an expired link lands on /forgot-password.)
  if (!data?.claims && request.nextUrl.pathname.startsWith("/account")) {
    const url = request.nextUrl.clone();
    url.pathname = "/sign-in";
    url.search = "?next=/account";
    return NextResponse.redirect(url);
  }

  return response;
}
