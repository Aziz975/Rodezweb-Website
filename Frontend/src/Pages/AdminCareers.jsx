import { Fragment, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase, Plus, Pencil, Trash2, Users, Download, FileText, Search,
  ChevronDown, ChevronUp, ExternalLink, Save, Send, Eye, EyeOff,
} from "lucide-react";
import { careersApi } from "../lib/api";
import AdminHeader from "../components/Admin/AdminHeader";

/*
  Admin careers manager (/admin/careers)
  - Vacancies: post, edit, open/close, delete
  - Applications: filter, change status, download résumé, export to Excel
*/

const APPLICATION_STATUSES = ["new", "reviewed", "shortlisted", "rejected", "hired"];

const emptyJob = {
  title: "", department: "", location: "", employment_type: "Full-time", experience: "",
  salary: "", openings: 1, summary: "", description: "", responsibilities: "", requirements: "",
  status: "open",
};

const input =
  "w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10";
const label = "mb-2 block text-sm font-semibold text-[#e8eeee]";
const card = "overflow-hidden rounded-2xl border border-white/10 bg-[#12181a] shadow-xl shadow-black/10";
const iconBtn = "rounded-lg border border-white/10 p-2.5 text-[#b8c2c3] transition hover:border-[#ffd21c]/30 hover:bg-[#ffd21c]/10 hover:text-[#ffd21c]";

const fmtDate = (v) =>
  v ? new Date(v).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";

const jobBadge = {
  open: "bg-emerald-400/10 text-emerald-300",
  closed: "bg-red-400/10 text-red-300",
  draft: "bg-amber-400/10 text-amber-200",
};

const appBadge = {
  new: "bg-sky-400/10 text-sky-300",
  reviewed: "bg-violet-400/10 text-violet-300",
  shortlisted: "bg-emerald-400/10 text-emerald-300",
  rejected: "bg-red-400/10 text-red-300",
  hired: "bg-[#ffd21c]/15 text-[#ffd21c]",
};

export default function AdminCareers() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("jobs");

  // Vacancies
  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [form, setForm] = useState(emptyJob);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Applications
  const [apps, setApps] = useState([]);
  const [appsLoading, setAppsLoading] = useState(true);
  const [filters, setFilters] = useState({ job_id: "", status: "", search: "" });
  const [expanded, setExpanded] = useState(null);
  const [exporting, setExporting] = useState(false);

  // Not signed in / session expired -> login page, then back here.
  const handleError = useCallback(
    (err, fallback) => {
      if (err?.status === 401) {
        navigate("/admin", { replace: true, state: { from: { pathname: "/admin/careers" } } });
        return;
      }
      console.error(err);
      alert(err?.message || fallback);
    },
    [navigate]
  );

  const loadJobs = useCallback(async () => {
    try {
      const data = await careersApi.adminJobs();
      setJobs(data.jobs || []);
    } catch (err) {
      handleError(err, "Unable to load vacancies.");
    } finally {
      setJobsLoading(false);
    }
  }, [handleError]);

  const loadApps = useCallback(async () => {
    try {
      const data = await careersApi.applications(filters);
      setApps(data.applications || []);
    } catch (err) {
      handleError(err, "Unable to load applications.");
    } finally {
      setAppsLoading(false);
    }
  }, [filters, handleError]);

  // First load (later refreshes call loadJobs directly)
  useEffect(() => {
    let active = true;
    careersApi
      .adminJobs()
      .then((data) => active && setJobs(data.jobs || []))
      .catch((err) => active && handleError(err, "Unable to load vacancies."))
      .finally(() => active && setJobsLoading(false));
    return () => {
      active = false;
    };
  }, [handleError]);

  // Small delay so typing in search doesn't fire a request per key
  useEffect(() => {
    const t = setTimeout(loadApps, 250);
    return () => clearTimeout(t);
  }, [loadApps]);

  /* ---------- Vacancies ---------- */

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const resetForm = () => {
    setForm(emptyJob);
    setEditingId(null);
  };

  const scrollToForm = () =>
    setTimeout(() => document.getElementById("job-form")?.scrollIntoView({ behavior: "smooth" }), 50);

  const startCreate = () => {
    resetForm();
    setTab("jobs");
    scrollToForm();
  };

  const startEdit = (job) => {
    setForm({ ...emptyJob, ...Object.fromEntries(Object.keys(emptyJob).map((k) => [k, job[k] ?? emptyJob[k]])) });
    setEditingId(job.id);
    scrollToForm();
  };

  const saveJob = async (status) => {
    if (saving) return;
    if (form.title.trim().length < 3) return alert("Please enter a job title.");
    try {
      setSaving(true);
      const payload = { ...form, openings: Number(form.openings) || 1, status };
      if (editingId) await careersApi.updateJob(editingId, payload);
      else await careersApi.createJob(payload);
      alert(editingId ? "Vacancy updated." : status === "open" ? "Vacancy posted on the Careers page." : "Vacancy saved as draft.");
      resetForm();
      await loadJobs();
    } catch (err) {
      handleError(err, "Unable to save vacancy.");
    } finally {
      setSaving(false);
    }
  };

  const toggleOpen = async (job) => {
    try {
      await careersApi.updateJob(job.id, { status: job.status === "open" ? "closed" : "open" });
      await loadJobs();
    } catch (err) {
      handleError(err, "Unable to change status.");
    }
  };

  const removeJob = async (job) => {
    if (!window.confirm(`Delete "${job.title}"?\n\nIts ${job.applications} application(s) will be kept and can still be exported.`)) return;
    try {
      await careersApi.deleteJob(job.id);
      if (editingId === job.id) resetForm();
      await Promise.all([loadJobs(), loadApps()]);
    } catch (err) {
      handleError(err, "Unable to delete vacancy.");
    }
  };

  const viewApplicants = (job) => {
    setFilters({ job_id: String(job.id), status: "", search: "" });
    setTab("applications");
  };

  /* ---------- Applications ---------- */

  const setFilter = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));

  const changeStatus = async (app, status) => {
    setApps((list) => list.map((a) => (a.id === app.id ? { ...a, status } : a)));
    try {
      await careersApi.setStatus(app.id, status);
    } catch (err) {
      handleError(err, "Unable to update status.");
      loadApps();
    }
  };

  const removeApp = async (app) => {
    if (!window.confirm(`Delete the application from ${app.full_name}? This also deletes the résumé file.`)) return;
    try {
      await careersApi.deleteApplication(app.id);
      await Promise.all([loadApps(), loadJobs()]);
    } catch (err) {
      handleError(err, "Unable to delete application.");
    }
  };

  const downloadResume = async (app) => {
    try {
      await careersApi.downloadResume(app.id);
    } catch (err) {
      handleError(err, "Unable to download résumé.");
    }
  };

  const exportExcel = async () => {
    try {
      setExporting(true);
      await careersApi.exportExcel(filters);
    } catch (err) {
      handleError(err, "Unable to export applications.");
    } finally {
      setExporting(false);
    }
  };

  const totalNew = apps.filter((a) => a.status === "new").length;

  return (
    <div className="min-h-screen bg-[#0b0f10] text-[#e8eeee]">
      <AdminHeader title="Careers Dashboard" />

      <main className="mx-auto max-w-7xl space-y-10 px-5 py-8 md:px-8 md:py-10">
        {/* Page title + tabs */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wider text-[#e8eeee]">RECRUITMENT</p>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Careers</h2>
            <p className="mt-2 text-sm leading-6 text-[#98a4a6]">
              Post vacancies on your website and manage the candidates who apply.
            </p>
          </div>
          <button type="button" onClick={startCreate} className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#111516] transition hover:bg-[#e8eeee]">
            <Plus size={18} /> Post New Vacancy
          </button>
        </div>

        <div className="flex gap-2 border-b border-white/10" role="tablist">
          {[
            ["jobs", `Vacancies (${jobs.length})`, Briefcase],
            ["applications", `Applications (${apps.length})`, Users],
          ].map(([key, text, Icon]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                tab === key ? "border-[#ffd21c] text-white" : "border-transparent text-[#98a4a6] hover:text-white"
              }`}
            >
              <Icon size={16} /> {text}
            </button>
          ))}
        </div>

        {/* ===================== VACANCIES ===================== */}
        {tab === "jobs" && (
          <>
            <section className={card}>
              {jobsLoading ? (
                <div className="px-6 py-16 text-center text-[#98a4a6]">Loading vacancies...</div>
              ) : jobs.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left">
                    <thead className="bg-[#0b0f10] text-xs uppercase tracking-wider text-[#98a4a6]">
                      <tr>
                        {["Position", "Location / Type", "Posted", "Status", "Applicants"].map((h) => (
                          <th key={h} className="px-5 py-4 font-semibold">{h}</th>
                        ))}
                        <th className="px-5 py-4 text-right font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {jobs.map((job) => (
                        <tr key={job.id} className="transition hover:bg-white/[0.03]">
                          <td className="px-5 py-4">
                            <p className="font-semibold text-[#e8eeee]">{job.title}</p>
                            <p className="mt-1 text-xs text-[#748184]">{job.department || "—"} · {job.openings} opening{job.openings > 1 ? "s" : ""}</p>
                          </td>
                          <td className="px-5 py-4 text-sm text-[#b8c2c3]">
                            {job.location || "—"}
                            <span className="block text-xs text-[#748184]">{job.employment_type || ""}</span>
                          </td>
                          <td className="px-5 py-4 text-sm text-[#98a4a6]">{fmtDate(job.created_at)}</td>
                          <td className="px-5 py-4">
                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${jobBadge[job.status]}`}>{job.status}</span>
                          </td>
                          <td className="px-5 py-4">
                            <button type="button" onClick={() => viewApplicants(job)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ffd21c] hover:underline">
                              <Users size={15} /> {job.applications}
                            </button>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex justify-end gap-2">
                              {job.status === "open" && (
                                <a href={`/careers/${job.slug}`} target="_blank" rel="noreferrer" aria-label={`View ${job.title} on website`} title="View on website" className={iconBtn}>
                                  <ExternalLink size={16} />
                                </a>
                              )}
                              <button type="button" onClick={() => toggleOpen(job)} title={job.status === "open" ? "Close vacancy" : "Open vacancy"} aria-label={job.status === "open" ? `Close ${job.title}` : `Open ${job.title}`} className={iconBtn}>
                                {job.status === "open" ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                              <button type="button" onClick={() => startEdit(job)} title="Edit" aria-label={`Edit ${job.title}`} className={iconBtn}>
                                <Pencil size={16} />
                              </button>
                              <button type="button" onClick={() => removeJob(job)} title="Delete" aria-label={`Delete ${job.title}`} className="rounded-lg border border-white/10 p-2.5 text-[#98a4a6] transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="px-6 py-16 text-center">
                  <Briefcase size={28} className="mx-auto text-[#ffd21c]" />
                  <h3 className="mt-3 font-semibold text-white">No vacancies yet</h3>
                  <p className="mt-2 text-sm text-[#98a4a6]">Post your first vacancy using the form below.</p>
                </div>
              )}
            </section>

            {/* ---------- Create / edit form ---------- */}
            <section id="job-form" className="scroll-mt-8">
              <div className="mb-6">
                <p className="mb-2 text-sm font-semibold tracking-wider text-[#e8eeee]">VACANCY EDITOR</p>
                <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {editingId ? "Edit Vacancy" : "Post a New Vacancy"}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#98a4a6]">
                  Open vacancies appear instantly on the Careers page of your website.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveJob("open");
                }}
                className="space-y-6 rounded-2xl border border-white/10 bg-[#12181a] p-6 md:p-9"
              >
                <div>
                  <label className={label} htmlFor="j-title">Job Title *</label>
                  <input id="j-title" required value={form.title} onChange={update("title")} placeholder="e.g. Senior React Developer" className={input} />
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <div>
                    <label className={label} htmlFor="j-dept">Department</label>
                    <input id="j-dept" value={form.department} onChange={update("department")} placeholder="Development, Marketing, Design..." className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="j-loc">Location</label>
                    <input id="j-loc" value={form.location} onChange={update("location")} placeholder="e.g. Pune / Remote" className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="j-type">Employment Type</label>
                    <select id="j-type" value={form.employment_type} onChange={update("employment_type")} className={input}>
                      {["Full-time", "Part-time", "Internship", "Contract", "Freelance"].map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={label} htmlFor="j-exp">Experience</label>
                    <input id="j-exp" value={form.experience} onChange={update("experience")} placeholder="e.g. 2-4 years" className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="j-sal">Salary (optional)</label>
                    <input id="j-sal" value={form.salary} onChange={update("salary")} placeholder="e.g. ₹4-6 LPA" className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="j-open">Number of Openings</label>
                    <input id="j-open" type="number" min={1} max={999} value={form.openings} onChange={update("openings")} className={input} />
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="j-sum">Short Summary</label>
                  <input id="j-sum" maxLength={500} value={form.summary} onChange={update("summary")} placeholder="One line shown on the job card" className={input} />
                </div>

                <div>
                  <label className={label} htmlFor="j-desc">About the Role</label>
                  <textarea id="j-desc" rows={5} value={form.description} onChange={update("description")} placeholder="Describe the role, team and what makes it exciting..." className={`${input} resize-y leading-6`} />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="j-resp">Key Responsibilities</label>
                    <textarea id="j-resp" rows={7} value={form.responsibilities} onChange={update("responsibilities")} placeholder={"One point per line\nBuild responsive websites\nWork with designers"} className={`${input} resize-y leading-6`} />
                    <p className="mt-1 text-xs text-[#748184]">Write one point per line; it shows as a bullet list.</p>
                  </div>
                  <div>
                    <label className={label} htmlFor="j-req">Requirements</label>
                    <textarea id="j-req" rows={7} value={form.requirements} onChange={update("requirements")} placeholder={"One point per line\n2+ years with React\nGood communication"} className={`${input} resize-y leading-6`} />
                    <p className="mt-1 text-xs text-[#748184]">Write one point per line; it shows as a bullet list.</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
                  {editingId && (
                    <button type="button" onClick={resetForm} disabled={saving} className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-[#b8c2c3] transition hover:bg-white/5 hover:text-white">
                      Cancel Edit
                    </button>
                  )}
                  <button type="button" disabled={saving} onClick={() => saveJob("draft")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0b0f10] px-5 py-3 text-sm font-semibold text-[#d1d9da] transition hover:bg-white/5 disabled:opacity-50">
                    <Save size={17} /> Save as Draft
                  </button>
                  <button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#111516] transition hover:bg-[#e8eeee] disabled:opacity-50">
                    <Send size={17} /> {saving ? "Saving..." : editingId ? "Update & Publish" : "Publish Vacancy"}
                  </button>
                </div>
              </form>
            </section>
          </>
        )}

        {/* ===================== APPLICATIONS ===================== */}
        {tab === "applications" && (
          <section className="space-y-5">
            {/* Filters + Excel */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#12181a] px-4 py-3">
                <Search size={18} className="text-[#748184]" />
                <input value={filters.search} onChange={setFilter("search")} placeholder="Search name, email, phone, city..." aria-label="Search applications" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#697476]" />
              </div>
              <select value={filters.job_id} onChange={setFilter("job_id")} aria-label="Filter by position" className="rounded-xl border border-white/10 bg-[#12181a] px-4 py-3 text-sm text-white outline-none lg:w-60">
                <option value="">All positions</option>
                {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
              </select>
              <select value={filters.status} onChange={setFilter("status")} aria-label="Filter by status" className="rounded-xl border border-white/10 bg-[#12181a] px-4 py-3 text-sm capitalize text-white outline-none lg:w-44">
                <option value="">All statuses</option>
                {APPLICATION_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <button type="button" onClick={exportExcel} disabled={exporting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-60">
                <Download size={17} /> {exporting ? "Preparing..." : "Download Excel"}
              </button>
            </div>
            <p className="text-xs text-[#748184]">
              The Excel file includes every application matching the filters above{totalNew ? ` · ${totalNew} new` : ""}.
            </p>

            <div className={card}>
              {appsLoading ? (
                <div className="px-6 py-16 text-center text-[#98a4a6]">Loading applications...</div>
              ) : apps.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1000px] text-left">
                    <thead className="bg-[#0b0f10] text-xs uppercase tracking-wider text-[#98a4a6]">
                      <tr>
                        {["Candidate", "Position", "Experience", "Applied", "Status"].map((h) => (
                          <th key={h} className="px-5 py-4 font-semibold">{h}</th>
                        ))}
                        <th className="px-5 py-4 text-right font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {apps.map((app) => {
                        const open = expanded === app.id;
                        return (
                          <Fragment key={app.id}>
                            <tr className="transition hover:bg-white/[0.03]">
                              <td className="px-5 py-4">
                                <p className="font-semibold text-[#e8eeee]">{app.full_name}</p>
                                <p className="mt-1 text-xs text-[#98a4a6]">
                                  <a href={`mailto:${app.email}`} className="hover:text-[#ffd21c]">{app.email}</a> ·{" "}
                                  <a href={`tel:${app.phone}`} className="hover:text-[#ffd21c]">{app.phone}</a>
                                </p>
                              </td>
                              <td className="px-5 py-4 text-sm text-[#b8c2c3]">
                                {app.job_title}
                                {!app.job_id && <span className="block text-xs text-[#748184]">(vacancy deleted)</span>}
                              </td>
                              <td className="px-5 py-4 text-sm text-[#b8c2c3]">
                                {app.total_experience || "—"}
                                {app.notice_period && <span className="block text-xs text-[#748184]">Notice: {app.notice_period}</span>}
                              </td>
                              <td className="px-5 py-4 text-sm text-[#98a4a6]">{fmtDate(app.created_at)}</td>
                              <td className="px-5 py-4">
                                <select
                                  value={app.status}
                                  onChange={(e) => changeStatus(app, e.target.value)}
                                  aria-label={`Status for ${app.full_name}`}
                                  className={`cursor-pointer rounded-full border-0 px-3 py-1.5 text-xs font-semibold capitalize outline-none ${appBadge[app.status]}`}
                                >
                                  {APPLICATION_STATUSES.map((s) => <option key={s} value={s} className="bg-[#12181a] text-white">{s}</option>)}
                                </select>
                              </td>
                              <td className="px-5 py-4">
                                <div className="flex justify-end gap-2">
                                  <button type="button" onClick={() => downloadResume(app)} title="Download résumé" aria-label={`Download résumé of ${app.full_name}`} className={iconBtn}>
                                    <FileText size={16} />
                                  </button>
                                  <button type="button" onClick={() => setExpanded(open ? null : app.id)} title="Details" aria-expanded={open} aria-label={`Details for ${app.full_name}`} className={iconBtn}>
                                    {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                  </button>
                                  <button type="button" onClick={() => removeApp(app)} title="Delete" aria-label={`Delete application from ${app.full_name}`} className="rounded-lg border border-white/10 p-2.5 text-[#98a4a6] transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400">
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                            {open && (
                              <tr className="bg-[#0b0f10]/60">
                                <td colSpan={6} className="px-5 py-5">
                                  <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                      ["City", app.city],
                                      ["Current Company", app.current_company],
                                      ["Current CTC", app.current_ctc],
                                      ["Expected CTC", app.expected_ctc],
                                    ].map(([k, v]) => (
                                      <div key={k}>
                                        <dt className="text-xs uppercase tracking-wider text-[#748184]">{k}</dt>
                                        <dd className="mt-0.5 text-[#e8eeee]">{v || "—"}</dd>
                                      </div>
                                    ))}
                                  </dl>
                                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                                    {app.linkedin_url && <a href={app.linkedin_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#ffd21c] hover:underline">LinkedIn <ExternalLink size={13} /></a>}
                                    {app.portfolio_url && <a href={app.portfolio_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#ffd21c] hover:underline">Portfolio <ExternalLink size={13} /></a>}
                                    {app.resume_name && <span className="text-[#748184]">Résumé: {app.resume_name}</span>}
                                  </div>
                                  {app.cover_letter && (
                                    <p className="mt-4 whitespace-pre-line rounded-xl border border-white/10 p-4 text-sm leading-6 text-[#b8c2c3]">{app.cover_letter}</p>
                                  )}
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="px-6 py-16 text-center">
                  <Users size={28} className="mx-auto text-[#ffd21c]" />
                  <h3 className="mt-3 font-semibold text-white">No applications found</h3>
                  <p className="mt-2 text-sm text-[#98a4a6]">
                    {filters.search || filters.job_id || filters.status ? "Try changing the filters." : "Applications submitted on the Careers page will appear here."}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

