import { Suspense } from "react";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import Whiteboard from "@/components/Whiteboard";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PRICES, QUESTIONS, STEPS, SUBJECTS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <div className="top">
          <div className="hero wrap">
            <div className="hero-text">
              <h1>Get unstuck, one problem at a time</h1>
              <p>Live online lessons with one tutor and one student, working on the same whiteboard.</p>
              <a className="button" href="#book">Book a free lesson</a>
            </div>
            <Whiteboard />
          </div>
        </div>

        <section className="section wrap" id="subjects">
          <h2>Subjects we teach</h2>
          <ul className="books">
            {SUBJECTS.map((s) => (
              <li key={s.name}>
                {/* Opens the booking form with this subject already chosen */}
                <Link className="book" href={`/?subject=${s.name}#book`} style={{ "--cover": s.cover }}>
                  <div className="book-label">
                    <h3>{s.name}</h3>
                    <p>{s.topics}</p>
                  </div>
                  <span className="book-action">{s.action}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" id="how">
          <div className="section split ruled">
            <h2>How it works</h2>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap" id="prices">
          <div className="section split ruled">
            <h2>Prices</h2>
            <table className="prices">
              <tbody>
                {PRICES.map((p) => (
                  <tr key={p.name}>
                    <th scope="row">
                      {p.name}
                      <span>{p.detail}</span>
                    </th>
                    <td>{p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="wrap" id="questions">
          <div className="section split ruled">
            <h2>Common questions</h2>
            <div className="faq">
              {QUESTIONS.map((item, i) => (
                <details key={item.q} open={i === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="booking" id="book">
          <div className="section split wrap">
            <div className="booking-text">
              <h2>Book a free lesson</h2>
              <p>Tell us a little about the student and we’ll reply by email with a tutor and some times.</p>
            </div>
            <Suspense>
              <BookingForm />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
