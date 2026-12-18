import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Reply, Search, Trash2, TriangleAlert } from "lucide-react";
import { contactApi } from "../lib/api";
import AdminHeader from "../components/Admin/AdminHeader";

/*
  Admin messages (/admin/messages): everything sent with the contact form.
  Opening a new message marks it as read; "Reply by email" marks it as replied.
*/

const STATUSES = ["new", "read", "replied"];
const badge = {
  new: "bg-[#ffd21c]/15 text-[#ffd21c]",
  read: "bg-white/10 text-[#b8c2c3]",
  replied: "bg-emerald-400/10 text-emerald-300",
};
const field = "rounded-xl border border-white/10 bg-[#12181a] px-4 py-3 text-sm text-white outline-none focus-within:border-[#ffd21c]";

const fmtDate = (v) =>
  new Date(v).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const replyLink = (m) =>
  `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: ${m.title}`)}`;

export default function AdminMessages() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(null); // null = first load
  const [newCount, setNewCount] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [openId, setOpenId] = useState(null);
  const [error, setError] = useState("");

  const fail = useCallback(
    (err) => {
      // Not signed in / session expired -> login page, then back here.
      if (err.status === 401) navigate("/admin", { replace: true, state: { from: { pathname: "/admin/messages" } } });
      else setError(err.message);
    },
    [navigate]
  );

  useEffect(() => {
    let active = true;
    const timer = setTimeout(
      () =>
        contactApi
          .adminList({ search, status })
          .then((data) => {
            if (!active) return;
            setMessages(data.messages);
            setNewCount(data.newCount);
            setError("");
          })
          .catch((err) => active && fail(err)),
      search ? 300 : 0 // wait until typing stops
    );
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, status, fail]);

  const changeStatus = async (msg, next) => {
    if (msg.status === next) return;
    try {
      await contactApi.setStatus(msg.id, next);
      setMessages((list) => list.map((m) => (m.id === msg.id ? { ...m, status: next } : m)));
      setNewCount((n) => n + (next === "new") - (msg.status === "new"));
    } catch (err) {
      fail(err);
    }
  };

  const toggle = (msg) => {
    const opening = openId !== msg.id;
    setOpenId(opening ? msg.id : null);
    if (opening && msg.status === "new") changeStatus(msg, "read");
  };

  const remove = async (msg) => {
    if (!window.confirm(`Delete the message from ${msg.name}? This cannot be undone.`)) return;
    try {
      await contactApi.remove(msg.id);
      setMessages((list) => list.filter((m) => m.id !== msg.id));
      if (msg.status === "new") setNewCount((n) => n - 1);
    } catch (err) {
      fail(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f10] text-[#e8eeee]">
      <AdminHeader title="Messages Dashboard" />

      <main className="mx-auto max-w-7xl space-y-6 px-5 py-8 md:px-8 md:py-10">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-wider">CONTACT FORM</p>
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Messages
            {newCount > 0 && (
              <span className="ml-3 rounded-full bg-[#ffd21c] px-3 py-1 align-middle text-sm text-[#111516]">{newCount} new</span>
            )}
          </h2>
          <p className="mt-2 text-sm text-[#98a4a6]">Everything visitors send from the Contact page.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <label className={`flex flex-1 items-center gap-3 ${field}`}>
            <Search size={18} className="text-[#748184]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, title, message..."
              aria-label="Search messages"
              className="w-full bg-transparent outline-none placeholder:text-[#697476]"
            />
          </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={`capitalize sm:w-44 ${field}`}>
            <option value="">All messages</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {error && <p role="alert" className="rounded-xl bg-red-400/10 px-4 py-3 text-sm text-red-300">{error}</p>}
        {!messages && !error && <p className="text-sm text-[#98a4a6]">Loading…</p>}

        {messages?.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#12181a] px-6 py-16 text-center">
            <Mail size={28} className="mx-auto text-[#ffd21c]" />
            <h3 className="mt-3 font-semibold text-white">No messages found</h3>
            <p className="mt-2 text-sm text-[#98a4a6]">
              {search || status ? "Try changing the filters." : "Messages from the Contact page will appear here."}
            </p>
          </div>
        )}

        {messages?.length > 0 && (
          <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#12181a]">
            {messages.map((m) => {
              const open = openId === m.id;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => toggle(m)}
                    aria-expanded={open}
                    className="grid w-full gap-x-6 gap-y-1 px-5 py-4 text-left transition hover:bg-white/[0.03] md:grid-cols-[220px_1fr_auto] md:items-center"
                  >
                    <span className="min-w-0">
                      <span className={`block truncate text-white ${m.status === "new" ? "font-bold" : "font-medium"}`}>{m.name}</span>
                      <span className="block truncate text-xs text-[#98a4a6]">{m.email}</span>
                    </span>
                    <span className="min-w-0">
                      <span className={`block truncate text-sm text-white ${m.status === "new" ? "font-bold" : ""}`}>{m.title}</span>
                      <span className="block truncate text-xs text-[#98a4a6]">{m.service} · {m.message}</span>
                    </span>
                    <span className="flex items-center gap-3 text-xs text-[#98a4a6]">
                      {!m.email_sent && (
                        <TriangleAlert size={15} className="text-amber-400" aria-label="Email copy was not sent" />
                      )}
                      <span className={`rounded-full px-3 py-1 font-semibold capitalize ${badge[m.status]}`}>{m.status}</span>
                      {fmtDate(m.created_at)}
                    </span>
                  </button>

                  {open && (
                    <div className="space-y-4 bg-[#0b0f10]/60 px-5 py-5">
                      <p className="break-words text-lg font-bold text-white">{m.title}</p>
                      <p className="whitespace-pre-line break-words rounded-xl border border-white/10 p-4 text-sm leading-6 text-[#d1d9da]">
                        {m.message}
                      </p>
                      {!m.email_sent && (
                        <p className="text-xs text-amber-300">
                          This message was saved here, but no copy was emailed. Check the email settings on the server.
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={replyLink(m)}
                          onClick={() => changeStatus(m, "replied")}
                          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#111516] transition hover:bg-[#e8eeee]"
                        >
                          <Reply size={16} /> Reply by email
                        </a>
                        <select
                          value={m.status}
                          onChange={(e) => changeStatus(m, e.target.value)}
                          aria-label={`Status of the message from ${m.name}`}
                          className="rounded-xl border border-white/10 bg-[#12181a] px-4 py-2.5 text-sm capitalize text-white outline-none"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => remove(m)}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-[#98a4a6] transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
