import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Briefcase, MapPin, Clock, GraduationCap, Wallet, Users, X, Search,
  Upload, CheckCircle2, Rocket, HeartHandshake, TrendingUp, Laptop, ArrowRight,
  FileText, PhoneCall, MessagesSquare, PartyPopper, Mail, Building2,
} from "lucide-react";
import { careersApi } from "../lib/api";

/*
  Public careers page.
  /careers         -> list of open vacancies
  /careers/:slug   -> same page with that vacancy (and its application form) open
  Vacancies are managed by the admin at /admin/careers.

  Colours: every colour on this page comes from the --cr-* variables in
  <CareersTheme />, with one set for dark mode and one for bright mode.
  "text-white" is only used on orange (bg-[#f05a2d]) elements, which the
  global bright-mode overrides in theme.css leave white on purpose.
*/

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const RESUME_TYPES = [".pdf", ".doc", ".docx"];
const SITE_URL = "https://rodezweb.com";
const CAREERS_EMAIL = "info@rodezweb.com";
const OFFICE_COUNT = 6; // 5 in India + Dubai (same as the footer)

const perks = [
  { icon: Rocket, title: "Real Projects, Real Impact", text: "Work on websites, apps and campaigns for brands across industries from your very first week." },
  { icon: TrendingUp, title: "Grow Your Career", text: "Mentorship, regular feedback and clear growth paths help you level up faster." },
  { icon: HeartHandshake, title: "Supportive Team", text: "A friendly, collaborative culture where ideas are heard and good work is recognised." },
  { icon: Laptop, title: "Modern Tools", text: "Build with the latest technologies, frameworks and marketing platforms." },
];

// Edit these steps to match your real hiring process
const hiringSteps = [
  { icon: FileText, title: "Apply Online", text: "Pick a role, fill in the short form and upload your résumé." },
  { icon: PhoneCall, title: "Intro Call", text: "A quick conversation about you, your experience and the role." },
  { icon: MessagesSquare, title: "Interview", text: "Meet the team and show us how you think and work." },
  { icon: PartyPopper, title: "Welcome Aboard", text: "Get your offer and start building great things with us." },
];

const emptyForm = {
  full_name: "", email: "", phone: "", city: "", total_experience: "", current_company: "",
  current_ctc: "", expected_ctc: "", notice_period: "", linkedin_url: "", portfolio_url: "", cover_letter: "",
};

// Text from the admin form: one point per line -> bullet list
const toLines = (text) =>
  String(text || "").split(/\r?\n/).map((l) => l.replace(/^[\s•\-*]+/, "").trim()).filter(Boolean);

/* ---------------- Theme ---------------- */

function CareersTheme() {
  return (
    <style>{`
      .cr-root, .cr-modal {
        --cr-bg: #121212;
        --cr-bg-alt: #171717;
        --cr-card: #1c1c1c;
        --cr-card-hover: #222222;
        --cr-input: #161616;
        --cr-border: rgba(255, 255, 255, 0.1);
        --cr-border-strong: rgba(255, 255, 255, 0.2);
        --cr-text: #ffffff;
        --cr-muted: #b8b8b8;
        --cr-subtle: #8c8c8c;
        --cr-accent: #f05a2d;
        --cr-accent-soft: rgba(240, 90, 45, 0.14);
        --cr-accent-text: #ff8a65;
        --cr-glow: rgba(240, 90, 45, 0.28);
        --cr-success: #34d399;
        --cr-success-soft: rgba(52, 211, 153, 0.1);
        --cr-error: #f87171;
        --cr-error-soft: rgba(248, 113, 113, 0.1);
        --cr-overlay: rgba(0, 0, 0, 0.7);
        --cr-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
      }
      html.light .cr-root, html.light .cr-modal {
        --cr-bg: #fffaf7;
        --cr-bg-alt: #fff3ee;
        --cr-card: #ffffff;
        --cr-card-hover: #ffffff;
        --cr-input: #ffffff;
        --cr-border: rgba(20, 20, 20, 0.1);
        --cr-border-strong: rgba(20, 20, 20, 0.22);
        --cr-text: #141414;
        --cr-muted: #4f4f4f;
        --cr-subtle: #6b6b6b;
        --cr-accent: #e8552d;
        --cr-accent-soft: rgba(232, 85, 45, 0.1);
        --cr-accent-text: #b83a14;
        --cr-glow: rgba(240, 90, 45, 0.2);
        --cr-success: #047857;
        --cr-success-soft: rgba(4, 120, 87, 0.08);
        --cr-error: #b91c1c;
        --cr-error-soft: rgba(185, 28, 28, 0.07);
        --cr-overlay: rgba(20, 20, 20, 0.45);
        --cr-shadow: 0 20px 50px rgba(20, 20, 20, 0.12);
      }
      .cr-root, .cr-modal { color: var(--cr-text); }
      .cr-input::placeholder { color: var(--cr-subtle); opacity: 1; }
      .cr-input:focus {
        border-color: var(--cr-accent);
        box-shadow: 0 0 0 3px var(--cr-accent-soft);
      }
      .cr-grid-bg {
        background-image:
          linear-gradient(var(--cr-border) 1px, transparent 1px),
          linear-gradient(90deg, var(--cr-border) 1px, transparent 1px);
        background-size: 56px 56px;
        -webkit-mask-image: radial-gradient(ellipse at top, #000 20%, transparent 70%);
                mask-image: radial-gradient(ellipse at top, #000 20%, transparent 70%);
      }
    `}</style>
  );
}

/* ---------------- Small building blocks ---------------- */

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--cr-accent-soft)] px-4 py-2 text-[13px] font-semibold text-[color:var(--cr-accent-text)]">
    <span className="h-2 w-2 rounded-full bg-[color:var(--cr-accent)]" aria-hidden="true" />
    {children}
  </span>
);

const Accent = ({ children }) => <span className="text-[color:var(--cr-accent)]">{children}</span>;

const Meta = ({ icon: Icon, children }) =>
  children ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--cr-border)] px-3 py-1.5 text-[13px] text-[color:var(--cr-muted)]">
      <Icon size={14} className="text-[color:var(--cr-accent)]" aria-hidden="true" />
      {children}
    </span>
  ) : null;

const inputClass =
  "cr-input w-full rounded-xl border border-[color:var(--cr-border-strong)] bg-[color:var(--cr-input)] px-4 py-3 text-[15px] text-[color:var(--cr-text)] outline-none transition";

const labelClass = "mb-1.5 block text-sm font-semibold text-[color:var(--cr-text)]";

function Field({ label, name, required, type = "text", value, onChange, error, placeholder, autoComplete }) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className={labelClass}>
        {label} {required && <span className="text-[color:var(--cr-accent)]">*</span>}
      </label>
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className={inputClass}
      />
      {error && <p className="mt-1 text-xs text-[color:var(--cr-error)]">{error}</p>}
    </div>
  );
}

/* ---------------- Application form ---------------- */

function ApplyForm({ job }) {
  const [form, setForm] = useState(emptyForm);
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const fileRef = useRef(null);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const pickFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!RESUME_TYPES.includes(ext)) {
      setErrors((x) => ({ ...x, resume: "Please upload a PDF, DOC or DOCX file." }));
      e.target.value = "";
      return;
    }
    if (file.size > MAX_RESUME_SIZE) {
      setErrors((x) => ({ ...x, resume: "File size must be less than 5 MB." }));
      e.target.value = "";
      return;
    }
    setErrors((x) => ({ ...x, resume: undefined }));
    setResume(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    if (!resume) {
      setErrors((x) => ({ ...x, resume: "Please attach your résumé." }));
      return;
    }

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v.trim()));
    data.append("resume", resume);

    try {
      setSending(true);
      setErrors({});
      const res = await careersApi.apply(job.slug, data);
      setMessage({ type: "success", text: res.message });
      setForm(emptyForm);
      setResume(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      setErrors(err.fields || {});
      setMessage({ type: "error", text: err.message });
    } finally {
      setSending(false);
    }
  };

  if (message.type === "success") {
    return (
      <div
        className="rounded-2xl border border-[color:var(--cr-success)]/30 bg-[color:var(--cr-success-soft)] p-8 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto text-[color:var(--cr-success)]" size={44} aria-hidden="true" />
        <h3 className="rw-card-title mt-3 font-bold text-[color:var(--cr-text)]">Application Submitted!</h3>
        <p className="rw-text mt-2 text-[color:var(--cr-muted)]">{message.text}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5" aria-label={`Apply for ${job.title}`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="full_name" required value={form.full_name} onChange={update} error={errors.full_name} autoComplete="name" />
        <Field label="Email" name="email" type="email" required value={form.email} onChange={update} error={errors.email} autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" required value={form.phone} onChange={update} error={errors.phone} placeholder="+91 98765 43210" autoComplete="tel" />
        <Field label="Current City" name="city" value={form.city} onChange={update} error={errors.city} autoComplete="address-level2" />
        <Field label="Total Experience" name="total_experience" value={form.total_experience} onChange={update} error={errors.total_experience} placeholder="e.g. 2 years / Fresher" />
        <Field label="Current Company" name="current_company" value={form.current_company} onChange={update} error={errors.current_company} autoComplete="organization" />
        <Field label="Current CTC" name="current_ctc" value={form.current_ctc} onChange={update} error={errors.current_ctc} placeholder="e.g. 4 LPA" />
        <Field label="Expected CTC" name="expected_ctc" value={form.expected_ctc} onChange={update} error={errors.expected_ctc} placeholder="e.g. 6 LPA" />
        <Field label="Notice Period" name="notice_period" value={form.notice_period} onChange={update} error={errors.notice_period} placeholder="e.g. 30 days / Immediate" />
        <Field label="LinkedIn Profile" name="linkedin_url" type="url" value={form.linkedin_url} onChange={update} error={errors.linkedin_url} placeholder="https://linkedin.com/in/..." />
      </div>

      <Field label="Portfolio / GitHub / Website" name="portfolio_url" type="url" value={form.portfolio_url} onChange={update} error={errors.portfolio_url} placeholder="https://..." />

      <div>
        <label htmlFor="f-cover_letter" className={labelClass}>
          Why should we hire you?
        </label>
        <textarea
          id="f-cover_letter"
          name="cover_letter"
          rows={4}
          maxLength={5000}
          value={form.cover_letter}
          onChange={update}
          placeholder="Tell us briefly about yourself and why you'd be a great fit."
          className={`${inputClass} resize-y`}
        />
      </div>

      <div>
        <span className={labelClass}>
          Résumé <span className="text-[color:var(--cr-accent)]">*</span>
        </span>
        <label
          htmlFor="f-resume"
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition hover:border-[color:var(--cr-accent)] ${
            resume
              ? "border-[color:var(--cr-accent)] bg-[color:var(--cr-accent-soft)]"
              : "border-[color:var(--cr-border-strong)] bg-[color:var(--cr-input)]"
          }`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--cr-accent-soft)]">
            <Upload size={20} className="text-[color:var(--cr-accent)]" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-[color:var(--cr-text)]">
            {resume ? resume.name : "Click to upload your résumé"}
          </span>
          <span className="text-xs text-[color:var(--cr-subtle)]">PDF, DOC or DOCX · max 5 MB</span>
        </label>
        <input id="f-resume" ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={pickFile} className="sr-only" />
        {errors.resume && <p className="mt-1 text-xs text-[color:var(--cr-error)]">{errors.resume}</p>}
      </div>

      {message.type === "error" && (
        <p
          className="rounded-xl border border-[color:var(--cr-error)]/30 bg-[color:var(--cr-error-soft)] px-4 py-3 text-sm text-[color:var(--cr-error)]"
          role="alert"
        >
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f05a2d] px-8 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_25px_rgba(240,90,45,0.35)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
      >
        {sending ? "Submitting..." : "Submit Application"}
        {!sending && <ArrowRight size={18} aria-hidden="true" />}
      </button>
    </form>
  );
}

/* ---------------- Job detail (modal) ---------------- */

function JobModal({ job, onClose }) {
  const reduce = useReducedMotion();
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const sections = [
    ["About The Role", job.description, false],
    ["Key Responsibilities", job.responsibilities, true],
    ["Requirements", job.requirements, true],
  ];

  return (
    <motion.div
      className="cr-modal fixed inset-0 z-[100] flex items-end justify-center bg-[color:var(--cr-overlay)] p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-title"
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? {} : { y: 40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[color:var(--cr-border)] bg-[color:var(--cr-card)] text-[color:var(--cr-text)] shadow-[var(--cr-shadow)] sm:rounded-3xl"
      >
        {/* Header band */}
        <div className="relative overflow-hidden border-b border-[color:var(--cr-border)] bg-[color:var(--cr-bg-alt)] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
            style={{ background: "var(--cr-glow)" }}
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--cr-border)] bg-[color:var(--cr-card)] text-[color:var(--cr-muted)] transition hover:border-[color:var(--cr-accent)] hover:text-[color:var(--cr-accent)]"
          >
            <X size={20} />
          </button>

          <div className="relative">
            <Badge>{job.department || "Open Position"}</Badge>
            <h2 id="job-title" className="rw-subheading mt-4 pr-10 font-extrabold text-[color:var(--cr-text)]">
              {job.title}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              <Meta icon={MapPin}>{job.location}</Meta>
              <Meta icon={Clock}>{job.employment_type}</Meta>
              <Meta icon={GraduationCap}>{job.experience}</Meta>
              <Meta icon={Wallet}>{job.salary}</Meta>
              <Meta icon={Users}>{job.openings > 1 ? `${job.openings} openings` : null}</Meta>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {sections.map(([title, text, asList]) =>
            String(text || "").trim() ? (
              <div key={title} className="mb-9">
                <h3 className="rw-card-title flex items-center gap-3 font-bold text-[color:var(--cr-text)]">
                  <span className="h-5 w-1 rounded-full bg-[color:var(--cr-accent)]" aria-hidden="true" />
                  {title}
                </h3>
                {asList ? (
                  <ul className="mt-4 space-y-2.5">
                    {toLines(text).map((line, i) => (
                      <li key={i} className="rw-text flex gap-3 text-[color:var(--cr-muted)]">
                        <CheckCircle2 size={18} className="mt-[0.2em] shrink-0 text-[color:var(--cr-accent)]" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rw-text mt-4 whitespace-pre-line text-[color:var(--cr-muted)]">{text}</p>
                )}
              </div>
            ) : null
          )}

          <div className="rounded-2xl border border-[color:var(--cr-border)] bg-[color:var(--cr-bg-alt)] p-5 sm:p-8">
            <h3 className="rw-card-title font-bold text-[color:var(--cr-text)]">Apply For This Position</h3>
            <p className="mb-6 mt-1 text-sm text-[color:var(--cr-subtle)]">
              Fields marked <span className="text-[color:var(--cr-accent)]">*</span> are required.
            </p>
            <ApplyForm job={job} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Page ---------------- */

export default function Careers() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [department, setDepartment] = useState("All");
  const [query, setQuery] = useState("");
  const hiringSectionRef = useRef(null);
  const hiringTimerRef = useRef(null);
  const hiringPhaseRef = useRef("idle");
  const [activeHiringStep, setActiveHiringStep] = useState(-1);

  useEffect(() => {
    const el = hiringSectionRef.current;
    if (!el) return;

    const stop = () => {
      clearInterval(hiringTimerRef.current);
      hiringTimerRef.current = null;
    };

    const start = () => {
      if (reduce || hiringPhaseRef.current !== "idle") return;
      hiringPhaseRef.current = "running";
      let index = 0;
      setActiveHiringStep(0);
      hiringTimerRef.current = setInterval(() => {
        index += 1;
        setActiveHiringStep(index);
        if (index >= hiringSteps.length - 1) {
          stop();
          hiringPhaseRef.current = "done";
        }
      }, 1100);
    };

    const reset = () => {
      stop();
      hiringPhaseRef.current = "idle";
      setActiveHiringStep(-1);
    };

    if (reduce) {
      setActiveHiringStep(hiringSteps.length - 1);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) start();
        else if (entry.intersectionRatio === 0) reset();
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [reduce]);

  useEffect(() => {
    let active = true;
    careersApi
      .listOpen()
      .then((data) => active && setJobs(data.jobs || []))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const openJob = slug ? jobs.find((j) => j.slug === slug) : null;
  const closeJob = useCallback(() => navigate("/careers"), [navigate]);

  // Shareable job URL: title + Google "JobPosting" data for job search results
  useEffect(() => {
    if (!openJob) return;
    document.title = `${openJob.title} | Careers at Rodez Web Technologies`;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: openJob.title,
      description: [openJob.description, openJob.responsibilities, openJob.requirements].filter(Boolean).join("\n\n") || openJob.summary || openJob.title,
      datePosted: String(openJob.created_at || "").slice(0, 10),
      employmentType: openJob.employment_type || undefined,
      hiringOrganization: { "@type": "Organization", name: "Rodez Web Technologies", sameAs: SITE_URL, logo: `${SITE_URL}/images/rodezlogo.png` },
      jobLocation: openJob.location ? { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: openJob.location } } : undefined,
      url: `${SITE_URL}/careers/${openJob.slug}`,
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [openJob]);

  const departments = useMemo(
    () => ["All", ...new Set(jobs.map((j) => j.department).filter(Boolean))],
    [jobs]
  );

  const visible = jobs.filter((j) => {
    const q = query.trim().toLowerCase();
    return (
      (department === "All" || j.department === department) &&
      (!q || [j.title, j.department, j.location, j.summary].some((v) => String(v || "").toLowerCase().includes(q)))
    );
  });

  const fade = (delay = 0) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } };

  const stats = [
    { value: loading ? "–" : jobs.length, label: jobs.length === 1 ? "Open Role" : "Open Roles", icon: Briefcase },
    { value: loading ? "–" : Math.max(departments.length - 1, 1), label: "Teams Hiring", icon: Users },
    { value: OFFICE_COUNT, label: "Offices", icon: Building2 },
  ];

  return (
    // Negative top margin + matching padding: the page background also fills
    // the area behind the floating navbar (same as the Home hero).
    <div data-nav-offset className="cr-root -mt-[76px] min-h-screen w-full overflow-x-hidden bg-[color:var(--cr-bg)] pb-24 text-[color:var(--cr-text)] sm:-mt-[80px] lg:-mt-[92px]">
      <CareersTheme />

      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden px-5 pb-20 pt-[140px] sm:px-6 sm:pt-[150px] lg:pb-28 lg:pt-[180px]">
        <div aria-hidden="true" className="cr-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-12%] h-[520px] w-[min(1000px,120vw)] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, var(--cr-glow), transparent)" }}
        />

        <motion.div {...fade()} className="relative mx-auto flex max-w-[980px] flex-col items-center text-center">
          <Badge>We&apos;re Hiring</Badge>
          <h1
            className="mt-7 font-extrabold leading-[1.08] tracking-[-0.035em] text-[color:var(--cr-text)]"
            style={{ fontSize: "clamp(2.4rem, 1.2rem + 4.4vw, 5rem)" }}
          >
            Build The Future
            <br />
            Of{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Digital</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.12em] bottom-[0.08em] z-0 h-[0.32em] rounded-sm bg-[color:var(--cr-accent)] opacity-35"
              />
            </span>{" "}
            With Us
          </h1>
          <p className="rw-lead mt-7 max-w-[640px] text-[color:var(--cr-muted)]">
            Join a team of designers, developers and marketers who help businesses{" "}
            <Accent>grow online</Accent>. Do meaningful work, learn every day and{" "}
            <Accent>shape your career</Accent> with us.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#open-positions"
              className="inline-flex items-center gap-2 rounded-full bg-[#f05a2d] px-8 py-4 text-[15px] font-bold text-white shadow-[0_12px_30px_rgba(240,90,45,0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              View Open Positions <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--cr-border-strong)] bg-[color:var(--cr-card)] px-8 py-4 text-[15px] font-semibold text-[color:var(--cr-text)] transition hover:border-[color:var(--cr-accent)]"
            >
              <Mail size={18} className="text-[color:var(--cr-accent)]" aria-hidden="true" />
              Send Your Résumé
            </a>
          </div>

          {/* Stats */}
          <dl className="mt-14 grid w-full max-w-[720px] grid-cols-3 divide-x divide-[color:var(--cr-border)] rounded-2xl border border-[color:var(--cr-border)] bg-[color:var(--cr-card)] py-5 shadow-[var(--cr-shadow)]">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1 px-2">
                <Icon size={18} className="text-[color:var(--cr-accent)]" aria-hidden="true" />
                <dd className="text-[26px] font-extrabold leading-none text-[color:var(--cr-text)] sm:text-[32px]">{value}</dd>
                <dt className="text-[12px] font-medium text-[color:var(--cr-subtle)] sm:text-[13px]">{label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ===================== WHY JOIN ===================== */}
      <section className="mx-auto w-full max-w-[1300px] px-5 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge>Why Join Us</Badge>
          <h2 className="rw-heading mt-5 max-w-[820px] text-[color:var(--cr-text)]">
            A Place Where <Accent>Talent</Accent> Meets Opportunity
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              {...fade(i * 0.08)}
              className="group relative overflow-hidden rounded-2xl border border-[color:var(--cr-border)] bg-[color:var(--cr-card)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[color:var(--cr-accent)] hover:shadow-[var(--cr-shadow)]"
            >
              <span className="absolute right-5 top-5 text-[42px] font-extrabold leading-none text-[color:var(--cr-border-strong)]">
                0{i + 1}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f05a2d] shadow-[0_10px_24px_rgba(240,90,45,0.35)] transition group-hover:rotate-6">
                <Icon size={24} className="text-white" aria-hidden="true" />
              </span>
              <h3 className="rw-card-title mt-6 font-bold text-[color:var(--cr-text)]">{title}</h3>
              <p className="rw-text mt-2 text-[color:var(--cr-muted)]">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================== HIRING PROCESS ===================== */}
      <section ref={hiringSectionRef} className="mx-auto mt-24 w-full max-w-[1300px] px-5 sm:px-6 lg:mt-32">
        <div className="rounded-3xl border border-[color:var(--cr-border)] bg-[color:var(--cr-bg-alt)] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="flex flex-col items-center text-center">
            <Badge>How We Hire</Badge>
            <h2 className="rw-heading mt-5 text-[color:var(--cr-text)]">
              Simple, <Accent>Quick</Accent> &amp; Transparent
            </h2>
          </div>

          <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* Connecting line on desktop */}
            <span
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-[color:var(--cr-border-strong)] lg:block"
            />
            <span
              aria-hidden="true"
              className="absolute left-[12%] top-7 hidden h-px bg-[#f05a2d] transition-all duration-1000 ease-in-out lg:block"
              style={{
                width: `${(Math.max(activeHiringStep, 0) / (hiringSteps.length - 1)) * 76}%`,
              }}
            />
            {hiringSteps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative flex flex-col items-center text-center">
                <span
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--cr-border-strong)] transition-all duration-500 ease-out ${
                    i === activeHiringStep
                      ? "scale-110 border-[#f05a2d] bg-[#f05a2d] shadow-[0_0_28px_rgba(240,90,45,0.65)]"
                      : i < activeHiringStep
                        ? "border-[#f05a2d] bg-[#ffd9cc]"
                        : "bg-[color:var(--cr-card)]"
                  }`}
                >
                  <Icon
                    size={22}
                    className={i === activeHiringStep ? "text-white" : "text-[color:var(--cr-accent)]"}
                    aria-hidden="true"
                  />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#f05a2d] text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className={`mt-5 text-[17px] font-bold transition-colors duration-500 ${i === activeHiringStep ? "text-[#f05a2d]" : "text-[color:var(--cr-text)]"}`}>{title}</h3>
                <p className={`mt-2 max-w-[240px] text-[14px] leading-relaxed transition-colors duration-500 ${i === activeHiringStep ? "text-[color:var(--cr-text)]" : "text-[color:var(--cr-muted)]"}`}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===================== OPEN POSITIONS ===================== */}
      <section id="open-positions" className="mx-auto mt-24 w-full max-w-[1300px] scroll-mt-8 px-5 sm:px-6 lg:mt-32">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge>Open Positions</Badge>
            <h2 className="rw-heading mt-5 text-[color:var(--cr-text)]">
              Find Your <Accent>Next Role</Accent>
            </h2>
          </div>
          <div className="flex w-full items-center gap-2 rounded-full border border-[color:var(--cr-border-strong)] bg-[color:var(--cr-card)] px-5 py-3 transition focus-within:border-[color:var(--cr-accent)] lg:w-[360px]">
            <Search size={18} className="shrink-0 text-[color:var(--cr-subtle)]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles or locations"
              aria-label="Search open positions"
              className="cr-input w-full bg-transparent text-[15px] text-[color:var(--cr-text)] outline-none focus:shadow-none"
            />
          </div>
        </div>

        {departments.length > 2 && (
          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter by department">
            {departments.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDepartment(d)}
                aria-pressed={department === d}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                  department === d
                    ? "border-transparent bg-[#f05a2d] text-white shadow-[0_8px_20px_rgba(240,90,45,0.3)]"
                    : "border-[color:var(--cr-border-strong)] bg-[color:var(--cr-card)] text-[color:var(--cr-text)] hover:border-[color:var(--cr-accent)]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 space-y-4">
          {loading && (
            <div className="space-y-4" aria-label="Loading open positions" role="status">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="h-[148px] animate-pulse rounded-2xl border border-[color:var(--cr-border)] bg-[color:var(--cr-card)]"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <p
              className="rounded-2xl border border-[color:var(--cr-error)]/30 bg-[color:var(--cr-error-soft)] p-5 text-[color:var(--cr-error)]"
              role="alert"
            >
              {error}
            </p>
          )}

          {!loading && !error && visible.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[color:var(--cr-border-strong)] bg-[color:var(--cr-card)] p-8 text-center sm:p-14">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[color:var(--cr-accent-soft)]">
                <Briefcase size={30} className="text-[color:var(--cr-accent)]" aria-hidden="true" />
              </span>
              <h3 className="rw-card-title mt-5 font-bold text-[color:var(--cr-text)]">
                {jobs.length ? "No positions match your search" : "No open positions right now"}
              </h3>
              <p className="rw-text mx-auto mt-2 max-w-md text-[color:var(--cr-muted)]">
                We&apos;re always happy to meet talented people. Send your résumé to{" "}
                <a href={`mailto:${CAREERS_EMAIL}`} className="font-semibold text-[color:var(--cr-accent)] hover:underline">
                  {CAREERS_EMAIL}
                </a>{" "}
                and we&apos;ll reach out when a suitable role opens.
              </p>
            </div>
          )}

          {visible.map((job, i) => (
            <motion.article
              key={job.id}
              {...fade(Math.min(i, 5) * 0.06)}
              className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[color:var(--cr-border)] bg-[color:var(--cr-card)] p-6 transition duration-300 hover:border-[color:var(--cr-accent)] hover:bg-[color:var(--cr-card-hover)] hover:shadow-[var(--cr-shadow)] sm:p-8 lg:flex-row lg:items-center lg:justify-between"
            >
              {/* Accent bar on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-[#f05a2d] transition-transform duration-300 group-hover:scale-y-100"
              />
              <div className="min-w-0">
                {job.department && (
                  <span className="inline-block rounded-full bg-[color:var(--cr-accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[color:var(--cr-accent-text)]">
                    {job.department}
                  </span>
                )}
                <h3 className="rw-subheading mt-3 font-extrabold text-[color:var(--cr-text)]">
                  <Link to={`/careers/${job.slug}`} className="transition group-hover:text-[color:var(--cr-accent)]">
                    {job.title}
                  </Link>
                </h3>
                {job.summary && <p className="rw-text mt-2 max-w-3xl text-[color:var(--cr-muted)]">{job.summary}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Meta icon={MapPin}>{job.location}</Meta>
                  <Meta icon={Clock}>{job.employment_type}</Meta>
                  <Meta icon={GraduationCap}>{job.experience}</Meta>
                  <Meta icon={Wallet}>{job.salary}</Meta>
                </div>
              </div>

              <Link
                to={`/careers/${job.slug}`}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#f05a2d] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110 lg:self-center"
              >
                View &amp; Apply
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Link opened for a vacancy that is closed / removed */}
        {!loading && slug && !openJob && (
          <p
            className="mt-6 rounded-2xl border border-[color:var(--cr-border-strong)] bg-[color:var(--cr-card)] p-5 text-[color:var(--cr-muted)]"
            role="status"
          >
            The position you&apos;re looking for is no longer open. Please check the other openings above.
          </p>
        )}
      </section>

      {/* ===================== CTA ===================== */}
      <section className="mx-auto mt-24 w-full max-w-[1300px] px-5 sm:px-6 lg:mt-32">
        <motion.div
          {...fade()}
          className="relative overflow-hidden rounded-3xl bg-[#f05a2d] px-6 py-14 text-center sm:px-12 lg:py-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-black/15 blur-2xl" />
          <div className="relative">
            <h2 className="rw-heading text-white">Don&apos;t See The Right Role?</h2>
            <p className="rw-lead mx-auto mt-4 max-w-[600px] text-white/90">
              We&apos;re always looking for great people. Send us your résumé and tell us what you&apos;d love to work on.
            </p>
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-[#141414] transition hover:-translate-y-0.5"
            >
              <Mail size={18} aria-hidden="true" />
              {CAREERS_EMAIL}
            </a>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {openJob && <JobModal key={openJob.id} job={openJob} onClose={closeJob} />}
      </AnimatePresence>
    </div>
  );
}
