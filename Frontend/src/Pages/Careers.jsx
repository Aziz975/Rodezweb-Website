import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Briefcase, MapPin, Clock, GraduationCap, Wallet, Users, X, Search,
  Upload, CheckCircle2, Rocket, HeartHandshake, TrendingUp, Laptop, ArrowRight,
} from "lucide-react";
import { careersApi } from "../lib/api";

/*
  Public careers page.
  /careers         -> list of open vacancies
  /careers/:slug   -> same page with that vacancy (and its application form) open
  Vacancies are managed by the admin at /admin/careers.
*/

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const RESUME_TYPES = [".pdf", ".doc", ".docx"];
const SITE_URL = "https://rodezweb.com";

const perks = [
  { icon: Rocket, title: "Real Projects, Real Impact", text: "Work on websites, apps and campaigns for brands across industries from your very first week." },
  { icon: TrendingUp, title: "Grow Your Career", text: "Mentorship, regular feedback and clear growth paths help you level up faster." },
  { icon: HeartHandshake, title: "Supportive Team", text: "A friendly, collaborative culture where ideas are heard and good work is recognised." },
  { icon: Laptop, title: "Modern Tools", text: "Build with the latest technologies, frameworks and marketing platforms." },
];

const emptyForm = {
  full_name: "", email: "", phone: "", city: "", total_experience: "", current_company: "",
  current_ctc: "", expected_ctc: "", notice_period: "", linkedin_url: "", portfolio_url: "", cover_letter: "",
};

// Text from the admin form: one point per line -> bullet list
const toLines = (text) =>
  String(text || "").split(/\r?\n/).map((l) => l.replace(/^[\s•\-*]+/, "").trim()).filter(Boolean);

const Label = ({ children }) => (
  <p className="rw-eyebrow flex items-center gap-2 text-white/90 light:text-[#555555]">
    <span className="rw-dot" aria-hidden="true" />
    {children}
  </p>
);

const Meta = ({ icon: Icon, children }) =>
  children ? (
    <span className="inline-flex items-center gap-1.5 text-sm text-gray-300 light:text-[#555555]">
      <Icon size={15} className="text-[#f05a2d]" aria-hidden="true" />
      {children}
    </span>
  ) : null;

const inputClass =
  "w-full rounded-lg border border-white/15 bg-[#1c1c1c] px-4 py-3 text-[15px] text-white outline-none transition placeholder:text-gray-500 focus:border-[#f05a2d] focus:ring-2 focus:ring-[#f05a2d]/25";

function Field({ label, name, required, type = "text", value, onChange, error, placeholder, autoComplete }) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-semibold text-white">
        {label} {required && <span className="text-[#f05a2d]">*</span>}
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
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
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
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto text-emerald-400" size={40} aria-hidden="true" />
        <h3 className="rw-card-title mt-3">Application Submitted!</h3>
        <p className="rw-text mt-2 text-gray-300 light:text-[#555555]">{message.text}</p>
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
        <label htmlFor="f-cover_letter" className="mb-1.5 block text-sm font-semibold text-white">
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
        <span className="mb-1.5 block text-sm font-semibold text-white">
          Résumé <span className="text-[#f05a2d]">*</span>
        </span>
        <label
          htmlFor="f-resume"
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 bg-[#1c1c1c] px-4 py-6 text-center transition hover:border-[#f05a2d]"
        >
          <Upload size={22} className="text-[#f05a2d]" aria-hidden="true" />
          <span className="text-sm font-semibold text-white">{resume ? resume.name : "Click to upload your résumé"}</span>
          <span className="text-xs text-gray-400">PDF, DOC or DOCX · max 5 MB</span>
        </label>
        <input id="f-resume" ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={pickFile} className="sr-only" />
        {errors.resume && <p className="mt-1 text-xs text-red-400">{errors.resume}</p>}
      </div>

      {message.type === "error" && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400" role="alert">
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f05a2d] px-7 py-3.5 text-[15px] font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
      >
        {sending ? "Submitting..." : "Submit Application"}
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
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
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
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-[#242424] p-6 text-white sm:rounded-2xl sm:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
        >
          <X size={22} />
        </button>

        <Label>{job.department || "Open Position"}</Label>
        <h2 id="job-title" className="rw-subheading mt-3 pr-8">{job.title}</h2>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <Meta icon={MapPin}>{job.location}</Meta>
          <Meta icon={Clock}>{job.employment_type}</Meta>
          <Meta icon={GraduationCap}>{job.experience}</Meta>
          <Meta icon={Wallet}>{job.salary}</Meta>
          <Meta icon={Users}>{job.openings > 1 ? `${job.openings} openings` : null}</Meta>
        </div>

        {sections.map(([title, text, asList]) =>
          String(text || "").trim() ? (
            <div key={title} className="mt-8">
              <h3 className="rw-card-title">{title}</h3>
              {asList ? (
                <ul className="mt-3 space-y-2">
                  {toLines(text).map((line, i) => (
                    <li key={i} className="rw-text flex gap-3 text-gray-300 light:text-[#555555]">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f05a2d]" aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rw-text mt-3 whitespace-pre-line text-gray-300 light:text-[#555555]">{text}</p>
              )}
            </div>
          ) : null
        )}

        <div className="mt-10 border-t border-white/10 pt-8">
          <h3 className="rw-card-title mb-5">Apply For This Position</h3>
          <ApplyForm job={job} />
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

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1c1c1c] pb-24 text-white light:bg-[#fafafa] light:text-[#1c1c1c]">
      {/* ===================== HERO ===================== */}
      <section className="mx-auto w-full max-w-[1300px] px-5 pt-12 sm:px-6 lg:pt-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div {...fade()}>
            <Label>Careers</Label>
            <h1 className="rw-heading mt-4">
              <span className="text-[#f05a2d]">Build The Future</span> <br className="hidden sm:block" />
              Of Digital With Us
            </h1>
            <p className="rw-lead mt-6 max-w-[560px] text-[#fdfaf9] light:text-[#555555]">
              Join a team of designers, developers and marketers who help businesses{" "}
              <span className="text-[#f05a2d]">grow online</span>. Do meaningful work, learn every day and{" "}
              <span className="text-[#f05a2d]">shape your career</span> with us.
            </p>
          </motion.div>

          <a
            href="#open-positions"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f05a2d] px-7 py-3.5 text-[15px] font-bold text-white transition hover:brightness-110"
          >
            View Open Positions <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ===================== WHY JOIN ===================== */}
      <section className="mx-auto mt-20 w-full max-w-[1300px] px-5 sm:px-6 lg:mt-28">
        <Label>Why Join Us</Label>
        <h2 className="rw-heading mt-4 max-w-[900px]">
          A Place Where <span className="text-[#f05a2d]">Talent</span> Meets Opportunity
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <motion.div key={title} {...fade(i * 0.08)} className="rounded-xl bg-[#242424] p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f05a2d]/15">
                <Icon size={22} className="text-[#f05a2d]" aria-hidden="true" />
              </span>
              <h3 className="rw-card-title mt-5">{title}</h3>
              <p className="rw-text mt-2 text-gray-300 light:text-[#555555]">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================== OPEN POSITIONS ===================== */}
      <section id="open-positions" className="mx-auto mt-20 w-full max-w-[1300px] scroll-mt-24 px-5 sm:px-6 lg:mt-28">
        <Label>Open Positions</Label>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="rw-heading">Find Your Next Role</h2>
          <div className="flex w-full items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 lg:w-[340px]">
            <Search size={18} className="text-gray-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles or locations"
              aria-label="Search open positions"
              className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {departments.length > 2 && (
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by department">
            {departments.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDepartment(d)}
                aria-pressed={department === d}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  department === d ? "bg-[#f05a2d] text-white" : "bg-[#242424] text-white hover:brightness-110"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 space-y-4">
          {loading && <p className="rw-text text-gray-400">Loading open positions...</p>}

          {!loading && error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-red-400" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && visible.length === 0 && (
            <div className="rounded-xl bg-[#242424] p-8 text-center sm:p-12">
              <Briefcase size={36} className="mx-auto text-[#f05a2d]" aria-hidden="true" />
              <h3 className="rw-card-title mt-4">
                {jobs.length ? "No positions match your search" : "No open positions right now"}
              </h3>
              <p className="rw-text mx-auto mt-2 max-w-md text-gray-300 light:text-[#555555]">
                We're always happy to meet talented people. Send your résumé to{" "}
                <a href="mailto:info@rodezweb.com" className="font-semibold text-[#f05a2d] hover:underline">
                  info@rodezweb.com
                </a>{" "}
                and we'll reach out when a suitable role opens.
              </p>
            </div>
          )}

          {visible.map((job, i) => (
            <motion.article
              key={job.id}
              {...fade(Math.min(i, 5) * 0.06)}
              className="group flex flex-col gap-5 rounded-xl bg-[#242424] p-6 transition hover:ring-1 hover:ring-[#f05a2d]/60 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="min-w-0">
                {job.department && (
                  <span className="inline-block rounded-full bg-[#f05a2d]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#f05a2d]">
                    {job.department}
                  </span>
                )}
                <h3 className="rw-subheading mt-3">
                  <Link to={`/careers/${job.slug}`} className="transition group-hover:text-[#f05a2d]">
                    {job.title}
                  </Link>
                </h3>
                {job.summary && <p className="rw-text mt-2 max-w-3xl text-gray-300 light:text-[#555555]">{job.summary}</p>}
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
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
                View & Apply <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Link opened for a vacancy that is closed / removed */}
        {!loading && slug && !openJob && (
          <p className="mt-6 rounded-xl border border-white/15 p-5 text-gray-300 light:text-[#555555]" role="status">
            The position you're looking for is no longer open. Please check the other openings above.
          </p>
        )}
      </section>

      <AnimatePresence>
        {openJob && <JobModal key={openJob.id} job={openJob} onClose={closeJob} />}
      </AnimatePresence>
    </div>
  );
}
