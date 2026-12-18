
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");


/**
 * Shared API request function.
 * Supports JSON requests and httpOnly session cookies.
 */
async function request(path, { method = "GET", body } = {}) {
  let res;

  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      credentials: "include",
      headers: body !== undefined
        ? { "Content-Type": "application/json" }
        : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    throw new Error(
      "Cannot reach the server. Check your connection and try again.", { cause: error });
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(
      data.message || "Something went wrong. Please try again."
    );

    error.status = res.status;
    error.fields = data.errors;

    throw error;
  }

  return data;
}

/**
 * Query string helper.
 */
const qs = (params = {}) => {
  const q = new URLSearchParams(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  ).toString();

  return q ? `?${q}` : "";
};

/* =========================================
   AUTHENTICATION API
========================================= */

export const authApi = {
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: { email, password },
    }),

  logout: () =>
    request("/auth/logout", {
      method: "POST",
    }),

  me: () =>
    request("/auth/me"),

  changePassword: (email, currentPassword, newPassword) =>
    request("/auth/change-password", {
      method: "POST",
      body: {
        email,
        currentPassword,
        newPassword,
      },
    }),
};

/* =========================================
   BLOG API
========================================= */

export const blogApi = {
  // Public website

  listPublished: (params = {}) =>
    request(`/blogs${qs(params)}`),

  getBySlug: (slug) =>
    request(`/blogs/${encodeURIComponent(slug)}`),

  // Admin dashboard

  adminList: (params = {}) =>
    request(`/admin/blogs${qs(params)}`),

  adminGet: (id) =>
    request(`/admin/blogs/${encodeURIComponent(id)}`),

  create: (post) =>
    request("/admin/blogs", {
      method: "POST",
      body: post,
    }),

  update: (id, post) =>
    request(`/admin/blogs/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: post,
    }),

  remove: (id) =>
    request(`/admin/blogs/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),

  // Upload blog cover image.
  // Do not set Content-Type manually; fetch sets the multipart boundary.

  uploadImage: async (file) => {
    if (!file) {
      throw new Error("Please select an image to upload.");
    }

    const formData = new FormData();
    formData.append("image", file);

    let res;

    try {
      res = await fetch(`${API_URL}/admin/blogs/upload`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
    } catch (error) {
      throw new Error(
        "Cannot reach the server while uploading the image.", { cause: error });
    }

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const error = new Error(
        data.message || "Image upload failed."
      );

      error.status = res.status;
      error.fields = data.errors;

      throw error;
    }

    return data;
  },
};

/* =========================================
   STRATEGIC HERO API
========================================= */

export const heroApi = {
  get: async () => {
    let res;

    try {
      res = await fetch(`${API_URL}/hero`, {
        credentials: "include",
      });
    } catch (error) {
      throw new Error("Cannot reach the server. Please try again.", { cause: error });
    }

    const json = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(
        json.message || "Failed to load hero content."
      );
    }

    return json;
  },

  update: async (payload) => {
    let res;

    try {
      res = await fetch(`${API_URL}/hero`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      throw new Error("Cannot reach the server. Please try again.", { cause: error });
    }

    const json = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(
        json.message || "Failed to update hero content."
      );
    }

    return json;
  },
};

/* =========================================
   HOME PAGE CONTENT API (hero text + phone video)
========================================= */

// Uploaded files live next to /api: "/uploads/x.mp4" -> "https://site.com/uploads/x.mp4"
export const uploadUrl = (path) =>
  path?.startsWith("/uploads/") ? API_URL.replace(/\/api$/, "") + path : path;

export const homeContentApi = {
  get: () => request("/home-content"),
  updateHero: (hero) => request("/home-content/hero", { method: "PUT", body: hero }),
  resetVideo: () => request("/home-content/video", { method: "DELETE" }),

  // XMLHttpRequest because fetch cannot report upload progress.
  uploadVideo: (file, onProgress) =>
    new Promise((resolve, reject) => {
      const form = new FormData();
      form.append("video", file);

      const xhr = new XMLHttpRequest();
      xhr.open("POST", `${API_URL}/home-content/video`);
      xhr.withCredentials = true;
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress?.(Math.round((e.loaded / e.total) * 100));
      };
      xhr.onerror = () => reject(new Error("Cannot reach the server while uploading the video."));
      xhr.onload = () => {
        let data = {};
        try {
          data = JSON.parse(xhr.responseText);
        } catch {
          /* not JSON, e.g. an error page from the hosting */
        }
        if (xhr.status >= 200 && xhr.status < 300) return resolve(data);
        const error = new Error(
          data.message || (xhr.status === 413 ? "The video is too large for the server." : "Video upload failed.")
        );
        error.status = xhr.status;
        reject(error);
      };
      xhr.send(form);
    }),
};

/* =========================================
   CONTACT FORM API
========================================= */

export const contactApi = {
  // Public website
  send: (message) => request("/contact", { method: "POST", body: message }),

  // Admin dashboard
  adminList: (params = {}) => request(`/admin/messages${qs(params)}`),
  setStatus: (id, status) => request(`/admin/messages/${id}`, { method: "PATCH", body: { status } }),
  remove: (id) => request(`/admin/messages/${id}`, { method: "DELETE" }),
};

/* =========================================
   CAREERS API
========================================= */

// Sends multipart/form-data (fetch sets the boundary itself).
async function sendForm(path, formData) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });
  } catch (error) {
    throw new Error("Cannot reach the server. Check your connection and try again.", { cause: error });
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong. Please try again.");
    error.status = res.status;
    error.fields = data.errors;
    throw error;
  }
  return data;
}

// Downloads a protected file (Excel / résumé) using the admin session cookie.
async function downloadFile(path, fallbackName) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { credentials: "include" });
  } catch (error) {
    throw new Error("Cannot reach the server while downloading.", { cause: error });
  }

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const error = new Error(data.message || "Download failed.");
    error.status = res.status;
    throw error;
  }

  const disposition = res.headers.get("content-disposition") || "";
  const name = /filename="?([^";]+)"?/i.exec(disposition)?.[1] || fallbackName;

  const url = URL.createObjectURL(await res.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const careersApi = {
  // Public website
  listOpen: () => request("/careers"),
  getBySlug: (slug) => request(`/careers/${encodeURIComponent(slug)}`),
  apply: (slug, formData) => sendForm(`/careers/${encodeURIComponent(slug)}/apply`, formData),

  // Admin dashboard: vacancies
  adminJobs: () => request("/admin/careers/jobs"),
  createJob: (job) => request("/admin/careers/jobs", { method: "POST", body: job }),
  updateJob: (id, job) => request(`/admin/careers/jobs/${id}`, { method: "PUT", body: job }),
  deleteJob: (id) => request(`/admin/careers/jobs/${id}`, { method: "DELETE" }),

  // Admin dashboard: applications
  applications: (params = {}) => request(`/admin/careers/applications${qs(params)}`),
  setStatus: (id, status) => request(`/admin/careers/applications/${id}`, { method: "PATCH", body: { status } }),
  deleteApplication: (id) => request(`/admin/careers/applications/${id}`, { method: "DELETE" }),
  downloadResume: (id) => downloadFile(`/admin/careers/applications/${id}/resume`, "resume"),
  exportExcel: (params = {}) =>
    downloadFile(`/admin/careers/applications/export${qs(params)}`, "job-applications.xlsx"),
};
