import Link from "next/link";
import { redirect } from "next/navigation";
import { GoogleButton, SignUpForm } from "@/components/AuthForms";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getCustomer, googleSignInEnabled, safeNext } from "@/lib/auth";

export const metadata = { title: "Create an account" };

export default async function SignUpPage({ searchParams }) {
  const next = safeNext((await searchParams).next);
  if (await getCustomer()) redirect(next);

  return (
    <>
      <SiteHeader />
      <main className="top">
        <div className="auth wrap">
          <div className="auth-card">
            <h1>Create an account</h1>
            <p>Keep track of your lessons in one place.</p>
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
            <SignUpForm next={next} />
            <p className="auth-switch">
              Already have an account? <Link href={`/sign-in?next=${encodeURIComponent(next)}`}>Sign in</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
