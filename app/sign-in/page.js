import Link from "next/link";
import { redirect } from "next/navigation";
import { GoogleButton, SignInForm } from "@/components/AuthForms";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getCustomer, googleSignInEnabled, safeNext } from "@/lib/auth";

export const metadata = { title: "Sign in" };

const PROBLEMS = {
  google: "We couldn’t start Google sign-in. Please try again, or use your email and password.",
  link: "That link has expired or was already used. Sign in below, or create your account again.",
};

export default async function SignInPage({ searchParams }) {
  const { next: rawNext, error } = await searchParams;
  const next = safeNext(rawNext);
  if (await getCustomer()) redirect(next);

  return (
    <>
      <SiteHeader />
      <main className="top">
        <div className="auth wrap">
          <div className="auth-card">
            <h1>Sign in</h1>
            <p>See your lessons and book new ones.</p>
            {PROBLEMS[error] && <p className="notice notice-error" role="alert">{PROBLEMS[error]}</p>}
            {(await googleSignInEnabled()) ? (
              <>
                <div className="auth-providers">
                  <GoogleButton next={next} />
                </div>
                <p className="divider">or with your email</p>
              </>
            ) : (
              <div className="auth-providers" />
            )}
            <SignInForm next={next} />
            <p className="auth-switch">
              New here? <Link href={`/sign-up?next=${encodeURIComponent(next)}`}>Create an account</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
