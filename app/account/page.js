import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getCustomer } from "@/lib/auth";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const customer = await getCustomer();
  if (!customer) redirect("/sign-in?next=/account");

  return (
    <>
      <SiteHeader />
      <main className="top">
        <div className="auth wrap">
          <div className="auth-card">
            <h1>{customer.name ? `Hi, ${customer.name.split(" ")[0]}` : "My account"}</h1>
            <p>You’re signed in.</p>
            <dl className="account-details">
              {customer.name && (
                <>
                  <dt>Name</dt>
                  <dd>{customer.name}</dd>
                </>
              )}
              <dt>Email</dt>
              <dd>{customer.email}</dd>
              <dt>Signed in with</dt>
              <dd>{customer.provider === "google" ? "Google" : "Email and password"}</dd>
            </dl>
            <div className="account-actions">
              <Link className="button" href="/#book">Book a lesson</Link>
              <form action={signOut}>
                <button className="button button-quiet" type="submit">Sign out</button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
