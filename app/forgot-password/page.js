import Link from "next/link";
import { ForgotPasswordForm } from "@/components/AuthForms";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata = { title: "Reset your password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <SiteHeader />
      <main className="top">
        <div className="auth wrap">
          <div className="auth-card">
            <h1>Forgot your password?</h1>
            <p>Enter your email and we’ll send you a link to choose a new one.</p>
            <div className="auth-providers" />
            <ForgotPasswordForm />
            <p className="auth-switch">
              Remembered it? <Link href="/sign-in">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
