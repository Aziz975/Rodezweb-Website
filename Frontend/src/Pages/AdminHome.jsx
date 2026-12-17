import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExternalLink, RotateCcw, Save, Upload } from "lucide-react";
import { authApi, homeContentApi, uploadUrl } from "../lib/api";
import { DEFAULT_HERO, DEFAULT_VIDEO } from "../lib/homeContent";
import AdminHeader from "../components/Admin/AdminHeader";

/*
  Admin home page manager (/admin/home)
  - Hero text: the headline block at the top of the home page
  - Phone video: the video inside the phone below it
*/

const VIDEO_MAX_MB = 50;

// Same limits as the server
const FIELDS = [
  { key: "badge", label: "Small badge on top", max: 100 },
  { key: "line1", label: "Heading line 1", max: 120, required: true },
  { key: "highlight", label: "Heading line 2 (highlighted box)", max: 120 },
  { key: "line3", label: "Heading line 3", max: 120 },
  { key: "underline", label: "Underlined words after line 3", max: 80 },
  { key: "description", label: "Description", max: 500, multiline: true },
  { key: "button1", label: "Left button (opens Services)", max: 40 },
  { key: "button2", label: "Right button (opens Contact)", max: 40 },
];

const input =
  "w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10";
const card = "rounded-2xl border border-white/10 bg-[#12181a] p-6 shadow-xl shadow-black/10 md:p-8";
const primaryBtn =
  "flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#111516] transition hover:bg-[#e8eeee] disabled:cursor-not-allowed disabled:opacity-50";
const ghostBtn =
  "flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-[#b8c2c3] transition hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-50";

function Notice({ notice }) {
  if (!notice) return null;
  return (
    <p
      role={notice.error ? "alert" : "status"}
      className={`rounded-xl px-4 py-3 text-sm ${
        notice.error ? "bg-red-400/10 text-red-300" : "bg-emerald-400/10 text-emerald-300"
      }`}
    >
      {notice.text}
    </p>
  );
}

function HeroPreview({ hero }) {
  return (
    <div className="rounded-2xl bg-[#121212] px-5 py-10 text-center text-white ring-1 ring-white/10">
      {hero.badge && (
        <span className="inline-flex items-center gap-2 rounded-full bg-[#e8552d]/15 px-4 py-1.5 text-xs font-semibold text-[#ffb59f]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e8552d]" /> {hero.badge}
        </span>
      )}
      <p className="mt-5 break-words text-2xl font-extrabold leading-snug tracking-tight">
        {hero.line1}
        {hero.highlight && (
          <>
            <br />
            <span className="inline-block rounded bg-[#e8552d]/20 px-2">{hero.highlight}</span>
          </>
        )}
        {(hero.line3 || hero.underline) && <br />}
        {hero.line3}{" "}
        {hero.underline && (
          <span className="underline decoration-[#e8552d] decoration-2 underline-offset-4">{hero.underline}</span>
        )}
      </p>
      {hero.description && <p className="mt-4 text-sm text-[#b5b5b5]">{hero.description}</p>}
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-semibold">
        {hero.button1 && <span className="rounded-full border border-white/25 px-5 py-2.5">{hero.button1}</span>}
        {hero.button2 && <span className="rounded-full bg-white px-5 py-2.5 text-[#0d0d0b]">{hero.button2}</span>}
      </div>
    </div>
  );
}

export default function AdminHome() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [hero, setHero] = useState(DEFAULT_HERO);
  const [saving, setSaving] = useState(false);
  const [heroNotice, setHeroNotice] = useState(null);

  const [video, setVideo] = useState(null); // saved path, null = built-in video
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null); // local URL of the chosen file
  const [progress, setProgress] = useState(null); // null = not uploading
  const [resetting, setResetting] = useState(false);
  const [videoNotice, setVideoNotice] = useState(null);

  // Not signed in / session expired -> login page, then back here.
  const goToLogin = useCallback(
    () => navigate("/admin", { replace: true, state: { from: { pathname: "/admin/home" } } }),
    [navigate]
  );

  useEffect(() => {
    let active = true;
    Promise.all([authApi.me(), homeContentApi.get()])
      .then(([, { data }]) => {
        if (!active) return;
        setHero({ ...DEFAULT_HERO, ...data.hero });
        setVideo(data.video);
        setLoaded(true);
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401) goToLogin();
        else setLoadError(err.message);
      });
    return () => {
      active = false;
    };
  }, [goToLogin]);

  // Free the chosen file's preview when it is replaced or the page closes
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview]
  );

  const fail = (err, setNotice) => {
    if (err.status === 401) goToLogin();
    else setNotice({ error: true, text: err.message });
  };

  /* ---------- Hero text ---------- */

  const changeHero = (key, value) => {
    setHeroNotice(null);
    setHero((h) => ({ ...h, [key]: value }));
  };

  const saveHero = async (e) => {
    e.preventDefault();
    setSaving(true);
    setHeroNotice(null);
    try {
      const { data } = await homeContentApi.updateHero(hero);
      setHero({ ...DEFAULT_HERO, ...data.hero });
      setHeroNotice({ text: "Saved. The home page now shows this text." });
    } catch (err) {
      fail(err, setHeroNotice);
    } finally {
      setSaving(false);
    }
  };

  /* ---------- Phone video ---------- */

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const chooseFile = (e) => {
    const chosen = e.target.files?.[0];
    if (!chosen) return;
    setVideoNotice(null);

    let problem = "";
    if (!["video/mp4", "video/webm"].includes(chosen.type)) problem = "Please choose an MP4 or WebM video.";
    else if (chosen.size > VIDEO_MAX_MB * 1024 * 1024) problem = `The video must be smaller than ${VIDEO_MAX_MB} MB.`;
    if (problem) {
      clearFile();
      setVideoNotice({ error: true, text: problem });
      return;
    }

    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  };

  const uploadVideo = async () => {
    setProgress(0);
    setVideoNotice(null);
    try {
      const { data } = await homeContentApi.uploadVideo(file, setProgress);
      setVideo(data.video);
      clearFile();
      setVideoNotice({ text: "Uploaded. The phone on the home page now plays this video." });
    } catch (err) {
      fail(err, setVideoNotice);
    } finally {
      setProgress(null);
    }
  };

  const resetVideo = async () => {
    if (!window.confirm("Delete the uploaded video and go back to the original one?")) return;
    setResetting(true);
    setVideoNotice(null);
    try {
      const { data } = await homeContentApi.resetVideo();
      setVideo(data.video);
      setVideoNotice({ text: "The original video is back on the home page." });
    } catch (err) {
      fail(err, setVideoNotice);
    } finally {
      setResetting(false);
    }
  };

  const videoBusy = progress !== null || resetting;
  const videoSrc = preview || uploadUrl(video) || DEFAULT_VIDEO;

  return (
    <div className="min-h-screen bg-[#0b0f10] text-[#e8eeee]">
      <AdminHeader title="Home Page Dashboard" />

      <main className="mx-auto max-w-7xl space-y-10 px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wider">WEBSITE CONTENT</p>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Home Page</h2>
            <p className="mt-2 text-sm leading-6 text-[#98a4a6]">Change the hero text and the video inside the phone.</p>
          </div>
          <a href="/" target="_blank" rel="noreferrer" className={ghostBtn}>
            <ExternalLink size={17} /> View home page
          </a>
        </div>

        {loadError && <Notice notice={{ error: true, text: `${loadError} Reload the page to try again.` }} />}
        {!loaded && !loadError && <p className="text-sm text-[#98a4a6]">Loading…</p>}

        {loaded && (
          <>
            <section className={card}>
              <h3 className="text-lg font-bold text-white">Hero text</h3>
              <p className="mt-1 text-sm text-[#98a4a6]">Leave a field empty to hide it. Only heading line 1 is required.</p>

              <div className="mt-6 grid gap-8 lg:grid-cols-2">
                <form onSubmit={saveHero} className="space-y-5">
                  {FIELDS.map(({ key, label, max, required, multiline }) => {
                    const Field = multiline ? "textarea" : "input";
                    return (
                      <div key={key}>
                        <label htmlFor={`hero-${key}`} className="mb-2 flex justify-between gap-4 text-sm font-semibold">
                          <span>
                            {label} {required && <span className="text-[#ffd21c]">*</span>}
                          </span>
                          <span className="font-normal text-[#98a4a6]">
                            {hero[key].length}/{max}
                          </span>
                        </label>
                        <Field
                          id={`hero-${key}`}
                          value={hero[key]}
                          onChange={(e) => changeHero(key, e.target.value)}
                          maxLength={max}
                          required={required}
                          rows={multiline ? 3 : undefined}
                          className={input}
                        />
                      </div>
                    );
                  })}

                  <Notice notice={heroNotice} />

                  <div className="flex flex-wrap gap-3">
                    <button type="submit" disabled={saving} className={primaryBtn}>
                      <Save size={17} /> {saving ? "Saving…" : "Save text"}
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => {
                        setHero(DEFAULT_HERO);
                        setHeroNotice({ text: "Original text filled in. Click “Save text” to publish it." });
                      }}
                      className={ghostBtn}
                    >
                      <RotateCcw size={17} /> Fill in original text
                    </button>
                  </div>
                </form>

                <div className="lg:sticky lg:top-6 lg:self-start">
                  <p className="mb-2 text-sm font-semibold">Preview</p>
                  <HeroPreview hero={hero} />
                </div>
              </div>
            </section>

            <section className={card}>
              <h3 className="text-lg font-bold text-white">Phone video</h3>
              <p className="mt-1 text-sm text-[#98a4a6]">
                Upright (9:16) MP4 or WebM, up to {VIDEO_MAX_MB} MB. Smaller files start faster for visitors.
              </p>

              <div className="mt-6 grid gap-8 md:grid-cols-[220px_1fr]">
                <div>
                  <div className="aspect-[9/17] w-full max-w-[220px] overflow-hidden rounded-[28px] bg-black p-1.5 ring-1 ring-white/15">
                    <video
                      key={videoSrc}
                      src={videoSrc}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full rounded-[22px] object-cover"
                    />
                  </div>
                  <p className="mt-3 max-w-[220px] text-center text-xs text-[#98a4a6]">
                    {preview
                      ? "Chosen file, not uploaded yet"
                      : video
                        ? "Live now: your uploaded video"
                        : "Live now: original video"}
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label htmlFor="phone-video" className="mb-2 block text-sm font-semibold">
                      New video
                    </label>
                    <input
                      ref={fileRef}
                      id="phone-video"
                      type="file"
                      accept="video/mp4,video/webm"
                      onChange={chooseFile}
                      disabled={videoBusy}
                      className={`${input} file:mr-4 file:rounded-lg file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white`}
                    />
                    {file && <p className="mt-2 text-xs text-[#98a4a6]">{(file.size / 1048576).toFixed(1)} MB</p>}
                  </div>

                  {progress !== null && (
                    <div>
                      <div
                        role="progressbar"
                        aria-label="Video upload"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 overflow-hidden rounded-full bg-white/10"
                      >
                        <div className="h-full bg-[#ffd21c] transition-[width]" style={{ width: `${progress}%` }} />
                      </div>
                      <p className="mt-2 text-xs text-[#98a4a6]">
                        {progress < 100 ? `Uploading ${progress}%` : "Saving on the server…"}
                      </p>
                    </div>
                  )}

                  <Notice notice={videoNotice} />

                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={uploadVideo} disabled={!file || videoBusy} className={primaryBtn}>
                      <Upload size={17} /> Upload and publish
                    </button>
                    {file && (
                      <button type="button" onClick={clearFile} disabled={videoBusy} className={ghostBtn}>
                        Cancel
                      </button>
                    )}
                    {video && !file && (
                      <button type="button" onClick={resetVideo} disabled={videoBusy} className={ghostBtn}>
                        <RotateCcw size={17} /> Use original video
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
