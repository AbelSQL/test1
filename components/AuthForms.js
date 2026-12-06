"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { requestPasswordReset, signIn, signInWithGoogle, signUp, updatePassword } from "@/app/auth/actions";

function Submit({ children, busy }) {
  const { pending } = useFormStatus();
  return (
    <button className="button" type="submit" disabled={pending}>
      {pending ? busy : children}
    </button>
  );
}

function GoogleSubmit() {
  const { pending } = useFormStatus();
  return (
    <button className="google-button" type="submit" disabled={pending}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.4 5.7c4.3-4 6.9-9.9 6.9-17.2z" />
        <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.1z" />
        <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.8-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
      </svg>
      {pending ? "Opening Google…" : "Continue with Google"}
    </button>
  );
}

export function GoogleButton({ next }) {
  return (
    <form action={signInWithGoogle}>
      <input type="hidden" name="next" value={next} />
      <GoogleSubmit />
    </form>
  );
}

function Problem({ state }) {
  return state?.error ? <p className="notice notice-error" role="alert">{state.error}</p> : null;
}

export function SignInForm({ next }) {
  const [state, action] = useActionState(signIn, undefined);
  return (
    <form className="auth-form" action={action}>
      <input type="hidden" name="next" value={next} />
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={state?.email} required />
      </div>
      <div className="field">
        <div className="field-row">
          <label htmlFor="password">Password</label>
          <Link href="/forgot-password">Forgot your password?</Link>
        </div>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <Problem state={state} />
      <Submit busy="Signing in…">Sign in</Submit>
    </form>
  );
}

export function SignUpForm({ next }) {
  const [state, action] = useActionState(signUp, undefined);

  if (state?.sent) {
    return (
      <p className="notice" role="status">
        Nearly done. We sent a link to <strong>{state.sent}</strong>. Open it on this device to confirm your email and
        sign in. If it hasn’t arrived in a few minutes, check your spam folder.
      </p>
    );
  }

  return (
    <form className="auth-form" action={action}>
      <input type="hidden" name="next" value={next} />
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" defaultValue={state?.name} required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={state?.email} required />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} aria-describedby="password-hint" required />
        <small id="password-hint" className="hint">At least 8 characters.</small>
      </div>
      <Problem state={state} />
      <Submit busy="Creating your account…">Create account</Submit>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState(requestPasswordReset, undefined);

  if (state?.sent) {
    return (
      <p className="notice" role="status">
        If there’s an account for <strong>{state.sent}</strong>, we’ve sent it a link to choose a new password. Open it
        on this device. It can take a few minutes, so check your spam folder too.
      </p>
    );
  }

  return (
    <form className="auth-form" action={action}>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={state?.email} required />
      </div>
      <Problem state={state} />
      <Submit busy="Sending…">Send me a reset link</Submit>
    </form>
  );
}

export function NewPasswordForm({ email }) {
  const [state, action] = useActionState(updatePassword, undefined);
  return (
    <form className="auth-form" action={action}>
      {/* Lets password managers save the new password against the right account */}
      <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
      <div className="field">
        <label htmlFor="password">New password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} aria-describedby="password-hint" required />
        <small id="password-hint" className="hint">At least 8 characters.</small>
      </div>
      <div className="field">
        <label htmlFor="confirm">Type it again</label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      <Problem state={state} />
      <Submit busy="Saving…">Save new password</Submit>
    </form>
  );
}
