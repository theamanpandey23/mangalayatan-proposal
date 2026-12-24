"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Indicator, Progress } from "./motion";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from "lucide-react";
import { groups, courses } from "./courses";

const links = [
  "Overview",
  "Partnership",
  "Programmes",
  "Approvals",
  "Student Facilities",
  "Contact",
];
const id = (s: string) => s.toLowerCase().replace(" ", "-");
export function Logo() {
  return (
    <a href="#overview">
      <Image
        unoptimized
        src="/wordmark.png"
        width={225}
        height={52}
        className="logo"
        alt="Mangalayatan University"
      />
    </a>
  );
}
export function Links({
  active = "",
  close,
}: {
  active?: string;
  close?: () => void;
}) {
  return (
    <>
      {links.map((n) => (
        <a
          key={n}
          href={"#" + id(n)}
          onClick={close}
          aria-current={active === n ? "location" : undefined}
        >
          {n}
          {active === n && <Indicator id="nav-marker" />}
        </a>
      ))}
    </>
  );
}
export function Header() {
  const [open, set] = useState(false);
  const [scrolled, glass] = useState(false);
  const [active, mark] = useState("Overview");
  useEffect(() => {
    const update = () => {
      glass(window.scrollY > 12);
      mark(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "Contact"
          : links
              .filter(
                (n) =>
                  (document.getElementById(id(n))?.getBoundingClientRect()
                    .top ?? Infinity) <= 120,
              )
              .at(-1) || "Overview",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={scrolled ? "glass" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div
        className="wrap flex items-center justify-between gap-3"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a,.btn")) set(false);
        }}
      >
        <Logo />
        <nav className={open ? "open" : ""} id="navigation">
          <Links active={active} />
        </nav>
        <Partner />
        <button
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Navigation menu"
          className="menu"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <Progress />
    </header>
  );
}
export function Partner({ hero = false }: { hero?: boolean }) {
  return (
    <button
      className="btn"
      onClick={() =>
        (document.getElementById("enquiry") as HTMLDialogElement).showModal()
      }
    >
      Become a Partner {hero ? <ArrowRight /> : <ArrowUpRight />}
    </button>
  );
}
export function Enquiry() {
  const [preview, set] = useState<[string, string][]>();
  return (
    <dialog id="enquiry" aria-labelledby="title" onClose={() => set(undefined)}>
      <div className="flex items-center justify-between">
        <h3 id="title">Partner enquiry</h3>
        <button
          aria-label="Close enquiry"
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
        >
          <X />
        </button>
      </div>
      <p>Online enquiry submission is currently unavailable.</p>
      <form
        hidden={!!preview}
        onSubmit={(e) => {
          e.preventDefault();
          set(
            Array.from(new FormData(e.currentTarget), ([k, v]) => [
              k,
              String(v),
            ]),
          );
        }}
      >
        <div className="grid gap-x-4 sm:grid-cols-2">
          {[
            "Full name",
            "Institute or business name",
            "Mobile number",
            "Email address",
            "City",
            "State",
          ].map((n, i) => (
            <label key={n}>
              {n}
              <input
                required
                name={n}
                type={i === 2 ? "tel" : i === 3 ? "email" : "text"}
                pattern={i === 2 ? "[+]?[0-9 ]{10,16}" : undefined}
              />
            </label>
          ))}
        </div>
        <label>
          Interested programmes
          <input
            name="Programmes"
            required
            list="choices"
            placeholder="Enter one or more programmes"
          />
        </label>
        <datalist id="choices">
          {courses.map((c) => (
            <option
              key={c.group + c.name}
              value={c.group < 2 ? c.name : groups[c.group] + " in " + c.name}
            />
          ))}
        </datalist>
        <label>
          Message (optional)
          <textarea name="Message" />
        </label>
        <button className="btn mt-5">
          Submit Enquiry <ArrowRight />
        </button>
      </form>
      {preview && (
        <div aria-live="polite">
          {preview.map(([n, v]) => (
            <p key={n}>
              <b className="block">{n}</b>
              {v || "—"}
            </p>
          ))}
          <button className="btn" onClick={() => set(undefined)}>
            Edit details
          </button>
        </div>
      )}
    </dialog>
  );
}
type Item = [string, string];
const student: Item[] = [
  ["Student portal", "/student-portal.webp"],
  ["LMS dashboard", "/lms-portal.webp"],
  ["E-ID card", "/e-idcard.webp"],
  ["Sample degree", "/sample-degree.webp"],
];
const documents: Item[] = [
  ["NAAC certificate", "/images/naac-accreditation.jpeg"],
  ["UGC letter · 2012", "/images/ugc-approval.jpeg"],
  ["UGC letter · continued", "/images/ugc.jpeg"],
  ["DEB · ODL page 92", "/images/deb-approved-courses1.jpeg"],
  ["DEB · ODL page 93", "/images/deb-approved-courses2.jpeg"],
];
const media: Item[] = [
  ["Press · January 2023", "/images/newspaper-cutting.jpeg"],
  ["Brand campaign", "/images/brand-ambassador.jpg"],
  ["Campus entrance", "/images/university-banner.jpg"],
];
export function Gallery({ kind }: { kind: "student" | "documents" | "media" }) {
  const [selected, set] = useState(0),
    [zoom, scale] = useState(1);
  const ref = useRef<HTMLDialogElement>(null);
  const items = { student, documents, media }[kind],
    showcase = kind === "student";
  const [title, src] = items[selected];
  return (
    <>
      {showcase && (
        <div className="switch">
          {items.map(([n], i) => (
            <button
              key={n}
              aria-pressed={i === selected}
              onClick={() => set(i)}
            >
              {n}
              {selected === i && <Indicator id="showcase-marker" />}
            </button>
          ))}
        </div>
      )}
      <div className={"gallery " + kind}>
        {items.map(([name, file], i) =>
          showcase && selected !== i ? null : (
            <button
              key={file}
              onClick={() => {
                set(i);
                scale(1);
                ref.current?.showModal();
                ref.current?.querySelector(".overflow-auto")?.scrollTo(0, 0);
              }}
            >
              <span>
                <Image
                  src={file}
                  alt=""
                  fill
                  unoptimized
                  className="object-contain"
                />
              </span>
              <b>
                {name}
                <Maximize2 size={17} />
              </b>
            </button>
          ),
        )}
      </div>
      <dialog
        ref={ref}
        className="viewer"
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === "+") scale(Math.min(4, zoom + 0.5));
          if (e.key === "-") scale(Math.max(1, zoom - 0.5));
        }}
      >
        <div className="flex gap-3 items-center">
          <b className="mr-auto">{title}</b>
          <button
            aria-label="Zoom out"
            disabled={zoom === 1}
            onClick={() => scale(zoom - 0.5)}
          >
            <ZoomOut />
          </button>
          {zoom * 100}%
          <button
            aria-label="Zoom in"
            disabled={zoom === 4}
            onClick={() => scale(zoom + 0.5)}
          >
            <ZoomIn />
          </button>
          <button
            aria-label="Close preview"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
        </div>
        <div tabIndex={0} className="overflow-auto h-[72dvh] mt-4">
          <div
            style={{
              position: "relative",
              height: zoom * 100 + "%",
              width: zoom * 100 + "%",
            }}
          >
            <Image
              unoptimized
              key={src}
              src={src}
              alt={title}
              fill
              className="object-contain"
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
