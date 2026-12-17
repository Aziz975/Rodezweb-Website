import { useEffect, useState } from "react";
import { homeContentApi, uploadUrl } from "./api";

/*
  Home page content that the admin can change at /admin/home.
  The values below are shown until something is saved there, and whenever the
  server cannot be reached.
*/
export const DEFAULT_HERO = {
  badge: "Web, App & Digital Marketing Agency",
  line1: "Because First Impressions",
  highlight: "Now Happen Online",
  line3: "We Build D2C Experiences That",
  underline: "Win Customers!",
  description:
    "Websites, apps and digital marketing that turn visitors into customers and help your business grow online.",
  button1: "Explore Our Services",
  button2: "Grow My Business",
};
export const DEFAULT_VIDEO = "/team/insta.mp4";

const CACHE_KEY = "home-content";
const MAX_WAIT = 1000; // ms a first-time visitor waits before the built-in content shows

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY));
  } catch {
    return null;
  }
};

// One request, shared by the sections that mount together.
let pending = null;
const load = () => {
  pending ??= homeContentApi
    .get()
    .then(({ data }) => {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        /* storage blocked or full: works without it */
      }
      return data;
    })
    .finally(() => {
      pending = null;
    });
  return pending;
};

// ready = false only on a first visit, until the saved content (or MAX_WAIT) arrives.
export function useHomeContent() {
  const [content, setContent] = useState(readCache);
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    let active = true;
    const done = () => active && setWaited(true);
    const timer = setTimeout(done, MAX_WAIT);
    load()
      .then((data) => active && setContent(data))
      .catch(() => {}) // keep the cached / built-in content
      .finally(done);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  return {
    hero: { ...DEFAULT_HERO, ...content?.hero },
    videoSrc: uploadUrl(content?.video) || DEFAULT_VIDEO,
    ready: Boolean(content) || waited,
  };
}
