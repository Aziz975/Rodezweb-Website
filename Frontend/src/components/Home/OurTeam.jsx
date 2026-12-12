import { Link } from "react-router-dom";

/*
  "Our Team" section: a large founder card on the left, a quote and a
  grid of team members on the right, and a call-to-action button below.

  ── EDIT YOUR TEAM HERE ──────────────────────────────────────────────
  Names and roles below are placeholders. Replace them with real ones.
  photo: a path to an image in /public/images (e.g. "/images/team/rahul.jpg").
         Leave it as null and the card shows the person's initials instead.
*/

const FOUNDER = {
    name: "Founder Name",
    role: "Founder & CEO",
    tag: "Founder",
    photo: null,
    quote:
        "If a website doesn't bring you customers, it isn't finished. We keep working until it does.",
};

const TEAM = [
    { name: "Team Member", role: "Head of Development", photo: null },
    { name: "Aniket Sharma", role: "Wordpress Developer", photo: "/team/aniket.png" },
    { name: "Team Member", role: "App Developer", photo: null },
    { name: "Team Member", role: "Digital Marketing Lead", photo: null },
    { name: "Team Member", role: "SEO Specialist", photo: null },
    { name: "Team Member", role: "Client Success Manager", photo: null },
];

function initials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
}

// Photo, or an initials block when there is no photo yet
function Photo({ person, className }) {
    if (person.photo) {
        return (
            <img
                src={person.photo}
                alt={person.name}
                loading="lazy"
                className={`h-full w-full object-cover ${className}`}
            />
        );
    }
    return (
        <div
            aria-hidden="true"
            className={`flex h-full w-full items-center justify-center bg-[color:var(--tm-photo-bg)] text-[color:var(--tm-photo-text)] ${className}`}
        >
            <span className="text-[clamp(1.5rem,4vw,3rem)] font-extrabold tracking-tight">
                {initials(person.name)}
            </span>
        </div>
    );
}

export default function Ourteam() {
    return (
        <section className="tm-root w-full bg-[color:var(--tm-bg)] px-5 py-20 text-[color:var(--tm-text)] sm:px-8 lg:py-28">
            <style>{`
        .tm-root {
          --tm-bg: #1c1c1c;
          --tm-text: #ffffff;
          --tm-muted: rgba(255, 255, 255, 0.6);
          --tm-card: #242424;
          --tm-card-border: rgba(255, 255, 255, 0.1);
          --tm-photo-bg: #2e2e2e;
          --tm-photo-text: rgba(255, 255, 255, 0.55);
          --tm-badge-bg: rgba(240, 90, 45, 0.16);
          --tm-badge-text: #ffb59f;
          --tm-line: rgba(255, 255, 255, 0.15);
          --tm-btn-bg: #ffffff;
          --tm-btn-text: #0d0d0b;
        }
        html.light .tm-root {
          --tm-bg: #ffffff;
          --tm-text: #1c1c1c;
          --tm-muted: rgba(28, 28, 28, 0.6);
          --tm-card: #ffffff;
          --tm-card-border: rgba(28, 28, 28, 0.12);
          --tm-photo-bg: #f1f1f1;
          --tm-photo-text: rgba(28, 28, 28, 0.45);
          --tm-badge-bg: rgba(240, 90, 45, 0.12);
          --tm-badge-text: #b83a14;
          --tm-line: rgba(28, 28, 28, 0.15);
          --tm-btn-bg: #0d0d0b;
          --tm-btn-text: #ffffff;
        }
      `}</style>

            <div className="mx-auto w-full max-w-[1200px]">
                {/* Badge + heading */}
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[color:var(--tm-badge-bg)] px-4 py-2 text-[13px] font-semibold text-[color:var(--tm-badge-text)] sm:text-[14px]">
                    <span className="h-2 w-2 rounded-full bg-[#f05a2d]" />
                    The Rodez Web Team
                </span>
                <h2 className="rw-heading mt-5 font-extrabold tracking-tight">
                    The People Behind Your Growth.
                </h2>

                <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
                    {/* Founder card */}
                    <div className="self-start rounded-[28px] border border-[color:var(--tm-card-border)] bg-[color:var(--tm-card)] p-2.5">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-[22px]">
                            <Photo person={FOUNDER} />
                            <div className="absolute inset-x-3 bottom-3 flex items-start justify-between gap-3 rounded-2xl bg-[#f05a2d] p-4 text-white">
                                <div>
                                    <p className="text-[18px] font-bold leading-tight">{FOUNDER.name}</p>
                                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                                        {FOUNDER.role}
                                    </p>
                                </div>
                                <span className="shrink-0 rounded-full border border-white/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                                    {FOUNDER.tag}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quote + team grid */}
                    <div>
                        <blockquote className="border-l-[3px] border-[#f05a2d] pl-5">
                            <p className="text-[22px] font-medium leading-snug sm:text-[28px]">
                                “{FOUNDER.quote}”
                            </p>
                            <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--tm-muted)]">
                                {FOUNDER.name}, {FOUNDER.tag}
                            </footer>
                        </blockquote>

                        <div className="mt-8 flex items-center gap-4">
                            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--tm-muted)]">
                                The team on your project
                            </span>
                            <span className="h-px flex-1 bg-[color:var(--tm-line)]" />
                        </div>

                        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {TEAM.map((person, i) => (
                                <li
                                    key={`${person.name}-${i}`}
                                    className="rounded-[20px] border border-[color:var(--tm-card-border)] bg-[color:var(--tm-card)] p-2"
                                >
                                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[14px]">
                                        <Photo person={person} />
                                    </div>
                                    <div className="px-2 pb-2 pt-3">
                                        <p className="text-[15px] font-semibold leading-tight">{person.name}</p>
                                        <p className="mt-1 text-[12px] leading-snug text-[color:var(--tm-muted)]">
                                            {person.role}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-14 flex justify-center">
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 rounded-full bg-[color:var(--tm-btn-bg)] px-7 py-4 text-[15px] font-semibold text-[color:var(--tm-btn-text)] transition-transform hover:-translate-y-0.5"
                    >
                        Book a free consultation
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
