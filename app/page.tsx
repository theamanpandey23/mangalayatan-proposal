import { MotionSystem, NumberTicker } from "./motion";
import Image from "next/image";
import {
  Award,
  Landmark,
  ShieldCheck,
  UsersRound,
  CalendarDays,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  MonitorCheck,
  Headset,
  Megaphone,
  Presentation,
  ClipboardCheck,
  CalendarCheck,
  ChartNoAxesCombined,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { Header, Partner, Gallery, Enquiry, Logo, Links } from "./widgets";
import { Programmes, Estimate } from "./programmes";

const trust = [
  [Award, "NAAC A+", "Accreditation"],
  [Landmark, "UGC-DEB", "Entitlement"],
  [ShieldCheck, "AICTE", "Applicable approval"],
  [UsersRound, "AIU", "Membership"],
  [CalendarDays, "Est. 2006", "Aligarh, Uttar Pradesh"],
] as const;
const benefits = [
  [
    MonitorCheck,
    "100% digital admission portal",
    "Submit applications, upload documents and track enrolment online.",
  ],
  [
    Headset,
    "Dedicated B2B relationship manager",
    "Bring verification questions, fee issues and university requests to one contact.",
  ],
  [
    Megaphone,
    "Co-branded marketing kit",
    "Share social media creatives, flyers, WhatsApp banners and brochures bearing your institute’s name and number.",
  ],
  [
    Presentation,
    "Counselor training",
    "Practise explaining courses and answering student questions with online training.",
  ],
  [
    ClipboardCheck,
    "End-to-end operations",
    "University teams coordinate eligibility checks, enrolment numbers and LMS activation.",
  ],
  [
    CalendarCheck,
    "Exam and result coordination",
    "Get academic calendar updates, exam form assistance and result notifications.",
  ],
] as const;
const onboarding = [
  [
    "KYC and registration",
    "Prepare Aadhaar, PAN and centre details. The proposal includes a ₹10,000 deposit.",
  ],
  [
    "Partner code activation",
    "The proposed activation time is within 24 hours, subject to confirmation.",
  ],
  [
    "Student mobilization",
    "Counsel local applicants and upload their files through the portal.",
  ],
  [
    "Enrolment and payout",
    "Confirm enrolment and reconcile the partner share under the signed agreement.",
  ],
];
const admission = [
  "Application",
  "Fee payment",
  "Document upload",
  "Admission approval",
  "LMS activation",
].map((t) => [t]);
const faq = [
  [
    "Who can explore a partnership?",
    "Education consultants, admission associates and coaching institutes can review the model and discuss registration with the university.",
  ],
  [
    "How is the partner share calculated?",
    "The proposal describes a flat 50% margin on confirmed admissions. The calculator uses annual tuition only. Confirm the eligible fee base and how direct payments affect the margin before signing.",
  ],
  [
    "Is the deposit refundable?",
    "The proposal lists ₹10,000 for onboarding. It does not specify refund conditions. Ask for written deposit terms in the final agreement.",
  ],
  [
    "Can diploma students enter a degree laterally?",
    "The January 2026 sheets list possible pathways. Verify that the university accepts the qualification for the intended degree, mode and session before advising a student.",
  ],
  [
    "What does a student need for BCA?",
    "The academic guide lists Class 12 from a recognised board in any stream. Check the latest criteria before applying.",
  ],
  [
    "How do students attend classes and sit exams?",
    "Students use the LMS for live classes, recordings and assignments. The university determines whether examinations are online or centre-based for the programme and session.",
  ],
];
function Title({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="tag">{label}</div>
      <h2>{children}</h2>
    </>
  );
}
function Section({
  children,
  id,
  tone = "",
}: {
  children: React.ReactNode;
  id?: string;
  tone?: string;
}) {
  return (
    <section className={"section " + tone} id={id}>
      <div className="wrap">
        <div>{children}</div>
      </div>
    </section>
  );
}
function Timeline({ steps }: { steps: string[][] }) {
  return (
    <ol className="timeline">
      {steps.map(([t, d], i) => (
        <li key={t}>
          <span>0{i + 1}</span>
          <b>{t}</b>
          {d && <p>{d}</p>}
        </li>
      ))}
    </ol>
  );
}

function Hero() {
  return (
    <>
      <section id="overview" className="hero">
        <Image
          fill
          preload
          unoptimized
          src="/images/university-banner.jpg"
          alt="Mangalayatan University main entrance in Aligarh"
          className="object-cover object-right"
        />
        <div className="wrap relative">
          <div className="tag">B2B Business Partnership Proposal</div>
          <h1>
            Grow Together.
            <br />
            <em>Lead Tomorrow.</em>
          </h1>
          <p>
            Build your education business with Mangalayatan University Online
            and its proposed associate partnership model.
          </p>
          <div className="flex flex-wrap gap-4">
            <Partner hero />
            <a className="btn outlineBtn" href="#partnership">
              Explore Partnership Benefits <ArrowDown />
            </a>
          </div>
          <div className="support">
            <MonitorCheck size={19} /> Digital admission support
          </div>
          <a className="seal" href="#approvals">
            <Award size={24} />
            <b>NAAC A+</b> Accredited
          </a>
          <a href="#calculator" className="share">
            <span>
              <ChartNoAxesCombined />
            </span>
            <div>
              <strong>
                <NumberTicker value={50} percent />
              </strong>
              Proposed revenue share
            </div>
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
      <div className="trust">
        <div className="wrap">
          {trust.map(([Icon, t, d]) => (
            <a key={t} href={t === "Est. 2006" ? "#about" : "#approvals"}>
              <Icon />
              <div>
                <b>{t}</b>
                <small>{d}</small>
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
export default function Page() {
  return (
    <>
      <MotionSystem>
        <Header />
        <main>
          <Hero />
          <Section id="about" tone="light">
            <div className="pair">
              <div>
                <Title label="About the university">
                  Mangalayatan University Online
                </Title>
                <p>
                  Established in 2006 in Aligarh, Uttar Pradesh, Mangalayatan
                  University offers online study for learners balancing
                  education with work or family commitments.
                </p>
                <p>
                  Education consultants and coaching institutes can help
                  students compare programmes, check eligibility and complete
                  their applications.
                </p>
                <blockquote>“Learn Today to Lead Tomorrow.”</blockquote>
              </div>
              <div className="campus">
                <Image
                  src="/images/university-banner.jpg"
                  unoptimized
                  fill
                  alt="University campus gates"
                  className="object-cover object-left"
                />
                <span>
                  <MapPin size={17} /> Aligarh, Uttar Pradesh
                </span>
              </div>
            </div>
          </Section>
          <Section id="partnership" tone="dark">
            <div className="pair">
              <div>
                <Title label="Partnership opportunity">
                  A proposed 50% revenue share
                </Title>
                <p>
                  For each confirmed admission, the proposal describes instant
                  margin deduction with no hidden deductions. The final
                  partnership agreement will determine the commercial terms.
                  Earnings are not guaranteed.
                </p>
                <a className="textlink" href="#calculator">
                  Calculate your illustrative share <ArrowRight />
                </a>
              </div>
              <div className="split">
                <div>
                  <strong>
                    <NumberTicker value={50} percent />
                  </strong>
                  Partner share
                </div>
                <div>
                  <strong>
                    <NumberTicker value={50} percent />
                  </strong>
                  Remaining share
                </div>
              </div>
            </div>
          </Section>
          <Section>
            <Title label="Partnership benefits">
              Marketing and operational support
            </Title>
            <div className="bento">
              {benefits.map(([Icon, title, desc], i) => (
                <article key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  {(i === 0 || i === 3) && (
                    <Image
                      unoptimized
                      src={
                        i ? "/training.webp" : "/images/admission-portal1.jpeg"
                      }
                      width={520}
                      height={265}
                      alt={
                        i
                          ? "Online counselor training"
                          : "Digital admission portal login"
                      }
                    />
                  )}
                </article>
              ))}
            </div>
          </Section>
          <Section tone="light" id="programmes">
            <Title label="Academic portfolio">Programmes and fees</Title>
            <Programmes />
          </Section>
          <Section id="calculator">
            <Estimate />
          </Section>
          <Section tone="light" id="approvals">
            <Title label="University credentials">
              Accreditation and approvals
            </Title>
            <div className="grid md:grid-cols-2 gap-x-12 mb-6">
              <p>
                The NAAC certificate records an institutional A+ grade through
                29 March 2028. The UGC letter covers university listing. The
                proposal also cites AIU membership and applicable AICTE approval
                for MBA and MCA.
              </p>
              <p>
                The DEB extracts cover open and distance learning (ODL). For
                online admissions, verify UGC-DEB entitlement and applicable
                AICTE approval for the specific programme and session with the{" "}
                <a className="underline" href="https://www.muonline.ac.in/">
                  university
                </a>
                .
              </p>
            </div>
            <Gallery kind="documents" />
          </Section>
          <Section id="student-facilities">
            <div className="pair">
              <div>
                <Title label="Student facilities">Learning online</Title>
                <p>
                  Students can join live interactive classes, revisit recorded
                  lectures and ask faculty for help through the learning
                  management system.
                </p>
                {[
                  "E-books and digital notes",
                  "Online assignments",
                  "Student portal and digital ID",
                ].map((t) => (
                  <div className="feature" key={t}>
                    <CheckCircle2 />
                    {t}
                  </div>
                ))}
              </div>
              <div>
                <Gallery kind="student" />
              </div>
            </div>
          </Section>
          <Section tone="light">
            <Title label="Student admissions">
              From application to LMS access
            </Title>
            <Timeline steps={admission} />
            <details>
              <summary>Required documents and details</summary>
              <ul className="list-disc pl-5">
                <li>
                  Class 10 and 12 marksheets, plus graduation marksheet for PG
                  applicants
                </li>
                <li>ABC ID and migration certificate if required</li>
                <li>Aadhaar card, passport-size photograph and signature</li>
                <li>Valid email, active mobile number and employment status</li>
                <li>Category certificate if applicable</li>
              </ul>
            </details>
          </Section>
          <Section tone="dark">
            <Title label="Partner onboarding">Becoming an associate</Title>
            <Timeline steps={onboarding} />
            <div className="terms">
              <h3>Partnership terms</h3>
              <p>
                The proposal sets no heavy minimum admission targets. It allows
                students to pay the official university account directly and
                also describes partners deducting their margin before remitting
                the balance. Confirm how these two payment routes work together
                in the final agreement before collecting fees.
              </p>
            </div>
          </Section>
          <Section>
            <Title label="Career opportunities">
              Careers and industry collaborations
            </Title>
            <Recruiters />
            <div className="grid md:grid-cols-3 gap-7">
              {[
                [
                  "Career paths",
                  "BCA graduates can explore software development, database administration, IT support and cybersecurity. The academic guide lists ICICI Bank, Genpact, Amazon, Infosys and Hyatt among recruiters and collaborators. Placement is not guaranteed.",
                ],
                [
                  "Degree recognition",
                  "For employment, competitive exams or higher study, check programme entitlement for the admission session and the eligibility rules of the employer, examination authority or accepting institution.",
                ],
                [
                  "Examinations",
                  "Semester assessments include online assignments and internal evaluation. Check university notices for the exam format, schedule and any centre requirements.",
                ],
              ].map(([t, d]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </Section>
          <Section tone="light">
            <Title label="Media gallery">Campus and press archive</Title>
            <Gallery kind="media" />
          </Section>
          <Section>
            <div className="pair items-start!">
              <TitleBlock />
              <div>
                {faq.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </Section>
          <Section tone="dark" id="contact">
            <div className="flex items-center justify-between flex-wrap gap-5">
              <div>
                <Title label="Contact">Explore a partnership</Title>
                <p>
                  Preview your enquiry or visit the{" "}
                  <a className="underline" href="https://www.muonline.ac.in/">
                    official university website
                  </a>{" "}
                  to get in touch.
                </p>
              </div>
              <Partner />
            </div>
          </Section>
        </main>
        <footer className="wrap">
          <div>
            <Logo />
            <b>Mangalayatan University Online</b>
            <small>Learn Today to Lead Tomorrow.</small>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Links />
          </div>
          <a className="textlink" href="https://www.muonline.ac.in/">
            muonline.ac.in <ArrowUpRight />
          </a>
        </footer>
        <Enquiry />
      </MotionSystem>
    </>
  );
}
function TitleBlock() {
  return (
    <div>
      <Title label="FAQs">Frequently asked questions</Title>
    </div>
  );
}

function Recruiters() {
  const logos = [
    ["icici", "ICICI Bank"],
    ["genpact", "Genpact"],
    ["amazon", "Amazon"],
    ["infosys", "Infosys"],
    ["hyatt", "Hyatt"],
    ["abbott", "Abbott"],
    ["policybazaar", "Policybazaar"],
    ["religare", "Religare"],
    ["lava", "Lava"],
    ["capgemini", "Capgemini"],
  ];
  return (
    <div
      className="marquee"
      role="group"
      aria-label="Recruiters and industry collaborations from the academic guide"
    >
      <input type="checkbox" aria-label="Pause logo movement" />
      {[0, 1].map((n) => (
        <div key={n} aria-hidden={n === 1}>
          {logos.map(([src, name]) => (
            <Image
              key={name}
              unoptimized
              src={"/" + src + ".png"}
              alt={name}
              width={116}
              height={50}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
