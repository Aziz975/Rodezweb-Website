// npm i leaflet
import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { contactApi } from "../../lib/api";

// company_url is a hidden trap for spam bots; people never see it
const EMPTY_FORM = { name: "", email: "", title: "", message: "", company_url: "" };

const OFFICES = [
  { city: "Greater Noida", role: "Head office", tz: "Asia/Kolkata", pos: [28.4744, 77.504],
    address: "Plot no. 7, Sector Techzone 4, Patwari, Greater Noida, Uttar Pradesh 201308" },
  { city: "Dubai", role: "International branch", tz: "Asia/Dubai", pos: [25.2697, 55.2963],
    address: "T-06, R-Floor, Sheikha Building, Al Ras, Dubai, UAE" },
  { city: "Raebareli", role: "Branch office", tz: "Asia/Kolkata", pos: [26.2309, 81.2332],
    address: "Opp. LIC Building, Canal Rd, Nirala Nagar, Raebareli, Uttar Pradesh 229001" },
  { city: "Dehradun", role: "Branch office", tz: "Asia/Kolkata", pos: [30.3165, 78.0322],
    address: "Street no. 1, opposite Brothers Hostel, Suddhowala, Dehradun, Uttarakhand 248007" },
  { city: "Bengaluru", role: "Branch office", tz: "Asia/Kolkata", pos: [12.9716, 77.5946],
    address: "The Pavilion, 62/63, Church St, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001" },
];

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null); // { text, error }
  const [active, setActive] = useState(0);
  const [service, setService] = useState("Website");
  const mapEl = useRef(null);
  const map = useRef(null);
  const markers = useRef([]);

  const bind = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
  });

  useEffect(() => {
    map.current = L.map(mapEl.current, { scrollWheelZoom: false }).setView(OFFICES[0].pos, 11);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map.current);
    markers.current = OFFICES.map((o, i) =>
      L.circleMarker(o.pos, { color: "#fff", weight: 3, fillColor: "#f15a2b", fillOpacity: 1, radius: 10 })
        .addTo(map.current)
        .bindTooltip(o.city)
        .on("click", () => setActive(i))
    );
    return () => map.current.remove();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.current.flyTo(OFFICES[active].pos, 11, { animate: !reduce, duration: 1.8 });
    markers.current.forEach((m, i) => m.setRadius(i === active ? 14 : 8));
  }, [active]);

  // Saves the message (admin panel -> Messages) and emails it to the team
  const send = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setNotice(null);
    try {
      const { message } = await contactApi.send({ ...form, service });
      setForm(EMPTY_FORM);
      setNotice({ text: message });
    } catch (err) {
      setNotice({ error: true, text: err.message });
    } finally {
      setSending(false);
    }
  };

  const field =
    "w-full rounded-2xl border border-white/10 bg-[#141414] px-5 py-4 text-white placeholder:text-white/35 focus:border-[#f05a2d] focus:outline-none light:border-black/15 light:bg-white light:text-[#1c1c1c] light:placeholder:text-[#767676]";

  return (
    <main className="bg-[#1c1c1c] px-5 py-20 font-['Manrope',sans-serif] text-white transition-colors duration-300 light:bg-white light:text-[#1c1c1c] md:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col">
            <p data-reveal className="text-sm font-bold uppercase tracking-[0.25em] text-[#f05a2d]">Contact Us</p>
            <h1 data-reveal style={{ "--reveal-delay": ".1s" }} className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              Got A Project Or A <span className="text-[#f05a2d]">Partnership</span> In Mind?
            </h1>
            <p data-reveal style={{ "--reveal-delay": ".2s" }} className="mt-6 max-w-md leading-relaxed text-white/65 light:text-[#555555]">
              Have a question or project in mind? We’d love to hear from you. Reach out through your
              preferred channel, and our team will get back to you as soon as possible.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-auto">
              {[
                ["Call us", "+91 81498 45323", "tel:+918149845323"],
                ["Email us", "info@rodezweb.com", "mailto:info@rodezweb.com"],
              ].map(([label, value, href], i) => (
                <a key={label} href={href} data-reveal style={{ "--reveal-delay": `${0.3 + i * 0.12}s` }} className="fx-lift fx-spot group rounded-3xl border border-white/10 bg-white/5 p-5 light:border-black/10 light:bg-[#f6f6f6] hover:border-[#f05a2d]">
                  <span className="flex items-center justify-between text-sm text-white/50 light:text-[#666666]">
                    {label}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f05a2d] text-white transition group-hover:rotate-45">↗</span>
                  </span>
                  <span className="mt-4 block break-all font-bold">{value}</span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={send} data-reveal="right" style={{ "--reveal-delay": ".15s" }} className="fx-spot relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#3a2118] via-[#242424] to-[#242424] light:border-black/10 light:from-[#ffe9e1] light:via-[#f8f8f8] light:to-[#f8f8f8] p-6 md:p-9">
            <p className="mb-3 font-bold">What can we help you with?</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {["Website", "Mobile App", "Digital Marketing", "E-Commerce"].map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={service === item}
                  onClick={() => setService(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition hover:-translate-y-0.5 ${
                    service === item ? "border-[#f05a2d] bg-[#f05a2d] text-white" : "border-white/15 text-white/70 hover:border-[#f05a2d] light:border-black/20 light:text-[#444444]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input {...bind("name")} required maxLength={150} autoComplete="name" aria-label="Name" placeholder="Name" className={field} />
              <input {...bind("email")} required type="email" maxLength={255} autoComplete="email" aria-label="Email" placeholder="Email" className={field} />
              <input {...bind("title")} required maxLength={200} aria-label="Title" placeholder="Title" className={`${field} sm:col-span-2`} />
              <textarea {...bind("message")} required maxLength={5000} rows={5} aria-label="Message" placeholder="Message" className={`${field} sm:col-span-2`} />
            </div>

            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <input {...bind("company_url")} tabIndex={-1} autoComplete="off" />
            </div>

            <div aria-live="polite">
              {notice && (
                <p
                  className={`mt-5 rounded-2xl px-5 py-4 text-sm font-semibold ${
                    notice.error
                      ? "bg-red-500/15 text-red-300 light:bg-red-50 light:text-red-700"
                      : "bg-emerald-500/15 text-emerald-300 light:bg-emerald-50 light:text-emerald-700"
                  }`}
                >
                  {notice.text}
                  {notice.error && (
                    <>
                      {" "}You can also email us at{" "}
                      <a href="mailto:info@rodezweb.com" className="underline">info@rodezweb.com</a>.
                    </>
                  )}
                </p>
              )}
            </div>

            <button
              disabled={sending}
              className="fx-btn fx-shine mt-6 w-full rounded-full bg-[#f05a2d] py-4 font-bold text-white hover:bg-[#d94a1f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send Message →"}
            </button>
          </form>
        </section>

        <section className="mt-24">
          <h2 data-reveal className="text-3xl font-extrabold md:text-4xl">
            Our <span className="text-[#f05a2d]">Offices</span>
          </h2>
          <div data-reveal="zoom" className="relative isolate mt-8 overflow-hidden rounded-[2rem] border border-white/10 light:border-black/10">
            <div ref={mapEl} className="h-[30rem] w-full [&_.leaflet-tile]:brightness-[.65] [&_.leaflet-tile]:grayscale [html.light_&_.leaflet-tile]:brightness-100" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {OFFICES.map((o, i) => (
              <button
                key={o.city}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                data-reveal
                style={{ "--reveal-delay": `${0 + i * 0.08}s` }}
                className={`fx-spot rounded-3xl border p-5 text-left transition hover:-translate-y-1 ${
                  i === active
                    ? "border-[#f05a2d] bg-[#f05a2d] text-white"
                    : "border-white/10 bg-white/5 hover:border-[#f05a2d] light:border-black/10 light:bg-[#f6f6f6]"
                }`}
              >
                <span className="block text-xs uppercase tracking-wider opacity-70">{o.role}</span>
                <span className="mt-2 block text-lg font-extrabold">{o.city}</span>
                <span className="mt-2 block text-xs leading-relaxed opacity-75">{o.address}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
