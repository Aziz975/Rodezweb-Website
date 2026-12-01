
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

// Base URL without the /api suffix, for APIs that use a separate path.
const SERVER_URL = API_URL.replace(/\/api$/, "");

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
      "Cannot reach the server. Check your connection and try again."
    );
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
        "Cannot reach the server while uploading the image."
      );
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
      res = await fetch(`${SERVER_URL}/api/strategic-hero`, {
        credentials: "include",
      });
    } catch (error) {
      throw new Error("Cannot reach the server. Please try again.");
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
      res = await fetch(`${SERVER_URL}/api/strategic-hero`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      throw new Error("Cannot reach the server. Please try again.");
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
