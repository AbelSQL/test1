"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CONTACT_EMAIL, SUBJECTS } from "@/lib/site";

export default function BookingForm() {
  const [sent, setSent] = useState(false);

  // Clicking a subject book adds ?subject=Math to the address
  const wanted = useSearchParams().get("subject");
  const subject = SUBJECTS.some((s) => s.name === wanted) ? wanted : "";

  // No server needed: this opens the visitor's email app with the request filled in
  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Subject: ${f.get("subject")}`,
      `Grade or age: ${f.get("grade")}`,
      `What's hard right now: ${f.get("topic") || "-"}`,
    ].join("\r\n");
    setSent(true);
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Free lesson: ${f.get("subject")}`)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="subject">Subject</label>
        <select id="subject" name="subject" key={subject} defaultValue={subject} required>
          <option value="">Choose a subject</option>
          {SUBJECTS.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="grade">Grade or age</label>
        <input id="grade" name="grade" required />
      </div>
      <div className="field field-wide">
        <label htmlFor="topic">What’s hard right now? (optional)</label>
        <textarea id="topic" name="topic" />
      </div>
      <button className="button" type="submit">Book a free lesson</button>
      <p className="form-status field-wide" role="status">
        {sent &&
          `Your email app should open with the request filled in. Press send there to finish. If nothing opens, write to ${CONTACT_EMAIL}.`}
      </p>
    </form>
  );
}
