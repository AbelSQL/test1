import Link from "next/link";
import { redirect } from "next/navigation";
import { NewPasswordForm } from "@/components/AuthForms";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getCustomer } from "@/lib/auth";

export const metadata = { title: "Choose a new password" };

// Reached from the reset email (which signs them in) or from "Change password" on the account page.
export default async function ResetPasswordPage() {
  const customer = await getCustomer();
  if (!customer) redirect("/forgot-password");

  return (
    <>
      <SiteHeader />
      <main className="top">
        <div className="auth wrap">
          <div className="auth-card">
            <h1>Choose a new password</h1>
            <p>For {customer.email}</p>
            <div className="auth-providers" />
            <NewPasswordForm email={customer.email} />
            <p className="auth-switch">
              <Link href="/account">Back to my account</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
