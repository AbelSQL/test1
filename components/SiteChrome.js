import Link from "next/link";
import { signOut } from "@/app/auth/actions";
import { getCustomer } from "@/lib/auth";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export async function SiteHeader() {
  const customer = await getCustomer();

  return (
    <div className="top">
      <header className="site-header wrap">
        <Link className="logo" href="/">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M3 29l3-10L21 4l7 7-15 15z" fill="currentColor" />
            <path d="M17.5 7.5l7 7" stroke="var(--leaf)" strokeWidth="2.5" />
          </svg>
          {SITE_NAME}
        </Link>
        <nav className="site-nav" aria-label="Main">
          <a href="/#subjects">Subjects</a>
          <a href="/#how">How it works</a>
          <a href="/#prices">Prices</a>
          <a href="/#questions">Questions</a>
          {customer ? (
            <>
              <Link className="nav-account" href="/account">My account</Link>
              <form className="nav-signout" action={signOut}>
                <button type="submit">Sign out</button>
              </form>
            </>
          ) : (
            <Link className="nav-account" href="/sign-in">Sign in</Link>
          )}
        </nav>
      </header>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <span>© {new Date().getFullYear()} {SITE_NAME}</span>
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </footer>
  );
}
