"use client";

import { useRef, useState } from "react";

// The tutor's red circle around a mistake
function Circled({ children }) {
  return (
    <span className="circled">
      {children}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M60 6C25 0 3 25 4 52c1 30 28 45 52 43 28-2 42-24 40-48C94 20 70 4 42 9" />
      </svg>
    </span>
  );
}

const LESSONS = [
  {
    id: "math",
    name: "Math",
    question: "Solve 3(x − 4) = 18",
    attempt: <>3x − <Circled>4</Circled> = 18</>,
    note: "Close! The 3 multiplies everything in the brackets. What happens to the 4?",
    fixed: ["3x − 12 = 18", "3x = 30", "x = 10"],
  },
  {
    id: "english",
    name: "English",
    question: "Write one sentence about the book you read",
    attempt: <>The book was <Circled>good</Circled> and I liked it.</>,
    note: "Good how? Tell me what it did to you while you were reading.",
    fixed: ["The book kept me guessing until the very last page."],
  },
  {
    id: "science",
    name: "Science",
    question: "Why does ice float on water?",
    attempt: <>Because ice is <Circled>lighter</Circled> than water.</>,
    note: "An iceberg weighs a lot! It’s lighter for its size. What’s the word for that?",
    fixed: ["Ice is less dense than water, so it floats."],
  },
];

export default function Whiteboard() {
  const [open, setOpen] = useState(0);
  const tabs = useRef([]);

  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (open + step + LESSONS.length) % LESSONS.length;
    setOpen(next);
    tabs.current[next].focus();
  }

  return (
    <div className="board">
      <div className="board-tabs" role="tablist" aria-label="Example lessons" onKeyDown={onKeyDown}>
        {LESSONS.map((lesson, i) => (
          <button
            key={lesson.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${lesson.id}`}
            aria-controls={`panel-${lesson.id}`}
            aria-selected={i === open}
            tabIndex={i === open ? 0 : -1}
            onClick={() => setOpen(i)}
          >
            {lesson.name}
          </button>
        ))}
      </div>

      <div className="board-panels">
        {LESSONS.map((lesson, i) => (
          <div
            key={lesson.id}
            className={i === open ? "panel is-open" : "panel"}
            role="tabpanel"
            id={`panel-${lesson.id}`}
            aria-labelledby={`tab-${lesson.id}`}
          >
            <p className="question">{lesson.question}</p>
            <p className="student">{lesson.attempt}</p>
            <p className="tutor">{lesson.note}</p>
            {lesson.fixed.map((line) => (
              <p className="student" key={line}>{line}</p>
            ))}
          </div>
        ))}
      </div>

      <div className="board-key">
        <span style={{ "--pen": "var(--pen-blue)" }}>Student’s pen</span>
        <span style={{ "--pen": "var(--pen-red)" }}>Tutor’s pen</span>
      </div>
    </div>
  );
}
