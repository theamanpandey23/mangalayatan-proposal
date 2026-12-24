"use client";
import { Indicator } from "./motion";
import { useState } from "react";
import { groups, courses, curriculum, registration, money } from "./courses";

export function Programmes() {
  const [group, setGroup] = useState(0);
  const historical = group > 1;
  return (
    <>
      <div className="switch">
        {groups.map((n, i) => (
          <button
            key={n}
            aria-pressed={i === group}
            onClick={() => setGroup(i)}
          >
            {n}
            {i === group && <Indicator id="course-marker" />}
          </button>
        ))}
      </div>
      <p role="status" className={historical ? "warning" : ""}>
        {historical
          ? "January 2026 · Historical reference only. Confirm current fees and lateral entry before counselling."
          : "January 2027 · Online degree programmes"}
      </p>
      <table>
        <thead>
          <tr>
            {[
              "Programme",
              "Eligibility",
              "Duration",
              historical ? "Yearly fee" : "Yearly tuition",
              "Exam / year",
              "Programme total",
            ].map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody key={group}>
          {courses
            .filter((c) => c.group === group)
            .map((c, index) => (
              <tr
                key={c.name}
                style={{ animationDelay: Math.min(index, 6) * 35 + "ms" }}
              >
                <th scope="row">
                  {c.name}
                  {c.path && (
                    <small className="block font-normal">
                      Lateral entry → {c.path}
                    </small>
                  )}
                </th>
                <td data-label="Eligibility">{c.eligible}</td>
                <td data-label="Duration">{c.years * 2} semesters</td>
                <td data-label={historical ? "Yearly fee" : "Yearly tuition"}>
                  {money(c.fee)}
                </td>
                <td data-label="Exam / year">{money(c.exam)}</td>
                <td data-label="Programme total">{money(c.total)}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <p className="note">
        Totals assume two semesters per year and include {money(registration)}{" "}
        one-time registration plus{" "}
        {historical
          ? "₹1,000 per semester for exams (₹1,500 for DCA and PGDCA). The historical sheets list these charges separately."
          : "₹3,000 per year for exams."}{" "}
        Confirm individual eligibility with the university.
      </p>
      {group === 0 && (
        <details>
          <summary>BCA semester-wise curriculum</summary>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {curriculum.map((s, i) => (
              <div key={s}>
                <b>Semester {i + 1}</b>
                <ul className="list-disc pl-5">
                  {s.split(",").map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p>Semester 6 subjects may change with curriculum updates.</p>
        </details>
      )}
    </>
  );
}
