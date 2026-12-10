
import { useState, useEffect, useCallback } from "react";
import {
  Upload, BookOpen, Plus, Search, Pencil, Trash2,
  Image as ImageIcon, Save, Send,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { blogApi } from "../lib/api";
import AdminHeader from "../components/Admin/AdminHeader";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const getTodayDate = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const formatDateForInput = (value) => {
  if (!value) return getTodayDate();
  const str = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.substring(0, 10);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return getTodayDate();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const formatDateForDisplay = (value) => {
  if (!value) return "—";
  const [year, month, day] = formatDateForInput(value).split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short", day: "2-digit", year: "numeric",
  });
};

const parseJsonArray = (value) => {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const parseTagsInput = (value) => {
  if (Array.isArray(value)) {
    return value.map((tag) => typeof tag === "string" ? tag : tag?.name || "").filter(Boolean);
  }
  return String(value || "").split(",").map((tag) => tag.trim()).filter(Boolean);
};

const createSlug = (value = "") =>
  value.toLowerCase().trim().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const imageUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  const base = API_BASE.replace(/\/api\/?$/, "").replace(/\/$/, "");
  return `${base}${src.startsWith("/") ? "" : "/"}${src}`;
};

const emptyArticle = {
  id: null,
  slug: "",
  category: "",
  tags: "",
  author: "Rodez Web Technologies",
  date: getTodayDate(),
  title: "",
  image: "",
  description: "",
  excerpt: "",
  content: "",
  read_time: "5 min read",
  status: "draft",
};

const toView = (blog) => {
  const categories = parseJsonArray(blog.categories);
  return {
    ...blog,
    id: blog.id ?? null,
    title: blog.title || "",
    slug: blog.slug || "",
    category: blog.category || categories[0] || "",
    tags: parseTagsInput(blog.tags).join(", "),
    author: blog.author || blog.author_name || "",
    description: blog.description || "",
    excerpt: blog.excerpt || blog.description || "",
    image: blog.image || blog.cover_image || "",
    date: formatDateForInput(blog.publication_date || blog.published_at || blog.created_at),
    content: blog.content || "",
    read_time: blog.read_time || "5 min read",
    status: blog.status || "draft",
  };
};

const getResponseData = (response) => response?.data ?? response ?? {};

const getBlogFromResponse = (response) => {
  const data = getResponseData(response);
  return data.blog || data.post || data;
};

const getBlogsFromResponse = (response) => {
  const data = getResponseData(response);
  if (Array.isArray(data)) return data;
  return data.blogs || data.posts || data.data || [];
};

export default function AdminBlog() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ ...emptyArticle });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Not signed in (or session expired)? Go to the login page and come back after.
  const redirectIfSignedOut = useCallback((err) => {
    if (err?.status !== 401) return false;
    navigate("/admin", { replace: true, state: { from: { pathname: "/admin/dashboard" } } });
    return true;
  }, [navigate]);

  const loadBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const response = await blogApi.adminList({ limit: 100 });
      setBlogs(getBlogsFromResponse(response).map(toView));
    } catch (err) {
      if (redirectIfSignedOut(err)) return;
      console.error("Failed to load blogs:", err);
      alert(err.message || "Unable to load blogs.");
    } finally {
      setLoading(false);
    }
  }, [redirectIfSignedOut]);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "title" && editingId === null ? { slug: createSlug(value) } : {}),
    }));
  };

  const resetForm = () => {
    setForm({ ...emptyArticle, date: getTodayDate() });
    setEditingId(null);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openCreateForm = () => {
    resetForm();
    scrollTo("create-article");
  };

  const handleSubmit = async (status) => {
    if (saving) return;

    if (!form.title.trim()) return alert("Please enter a blog title.");
    if (!form.slug.trim()) return alert("Please enter a blog URL slug.");
    if (!form.category.trim()) return alert("Please enter a blog category.");
    if (!form.date) return alert("Please select a publication date.");
    if (!form.content.trim()) return alert("Please enter blog content.");

    const payload = {
      title: form.title.trim(),
      slug: createSlug(form.slug),
      description: form.description.trim(),
      excerpt: form.excerpt.trim() || form.description.trim(),
      content: form.content.trim(),
      image: form.image.trim(),
      categories: form.category.split(",").map((item) => item.trim()).filter(Boolean),
      tags: parseTagsInput(form.tags),
      author_name: form.author.trim() || "Rodez Web Technologies",
      publication_date: form.date,
      read_time: form.read_time.trim() || "5 min read",
      status,
    };

    try {
      setSaving(true);
      if (editingId !== null) {
        await blogApi.update(editingId, payload);
        alert(status === "published" ? "Blog updated and published successfully!" : "Blog updated and saved as draft!");
      } else {
        await blogApi.create(payload);
        alert(status === "published" ? "Blog published successfully!" : "Blog saved as draft successfully!");
      }
      await loadBlogs();
      resetForm();
      scrollTo("articles");
    } catch (err) {
      if (redirectIfSignedOut(err)) return;
      console.error("Blog submission failed:", err);
      const details = err.fields ? "\n" + Object.values(err.fields).join("\n") : "";
      alert((err.message || "Unable to save blog.") + details);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (blog) => {
    try {
      const response = await blogApi.adminGet(blog.id);
      setForm({ ...emptyArticle, ...toView(getBlogFromResponse(response)) });
      setEditingId(blog.id);
      scrollTo("create-article");
    } catch (err) {
      if (redirectIfSignedOut(err)) return;
      console.error("Unable to load blog details:", err);
      alert(err.message || "Unable to load blog details.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;
    try {
      await blogApi.remove(id);
      await loadBlogs();
      if (editingId === id) resetForm();
      alert("Blog deleted successfully.");
    } catch (err) {
      if (redirectIfSignedOut(err)) return;
      console.error("Delete blog failed:", err);
      alert(err.message || "Unable to delete blog.");
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      return alert("Please select a PNG, JPG, or WebP image.");
    }
    if (file.size > MAX_IMAGE_SIZE) {
      return alert("Image size must be less than 5 MB.");
    }

    try {
      setUploading(true);
      const response = await blogApi.uploadImage(file);
      const data = getResponseData(response);
      const url = data.url || data.image || data.imageUrl || data.path;
      if (!url) throw new Error("Image uploaded, but the server did not return an image URL.");
      updateField("image", url);
      alert("Image uploaded successfully.");
    } catch (err) {
      if (redirectIfSignedOut(err)) return;
      console.error("Image upload failed:", err);
      alert(err.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const query = search.trim().toLowerCase();
    return !query || [blog.title, blog.author, blog.category, blog.description, blog.slug]
      .some((value) => String(value || "").toLowerCase().includes(query));
  });

  return (
    <div className="min-h-screen bg-[#0b0f10] text-[#e8eeee]">
      <AdminHeader title="Blog Dashboard" />

      <main className="mx-auto max-w-7xl space-y-12 px-5 py-8 md:px-8 md:py-10">
        <section id="articles">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold tracking-wider text-[#e8eeee]">CONTENT MANAGEMENT</p>
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Your Blogs</h2>
              <p className="mt-2 text-sm leading-6 text-[#98a4a6]">View, publish, edit and manage your blog articles.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              
              <button type="button" onClick={openCreateForm} className="flex items-center gap-2 rounded-xl bg-[white] px-5 py-3 text-sm font-semibold text-[#111516] shadow-sm transition hover:bg-[#e8eeee]">
                <Plus size={18} /> Create Blog
              </button>
            </div>
          </div>

          <div className="mb-5 flex items-center gap-3 rounded-xl border border-white/10 bg-[#12181a] px-4 py-3.5">
            <Search size={19} className="text-[#748184]" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by article title, author, or category..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#697476]" />
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#12181a] shadow-xl shadow-black/10">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <BookOpen size={19} className="text-[white]" />
                <h3 className="font-semibold text-white">All Blog Posts</h3>
              </div>
              <span className="rounded-full bg-[#ffd21c]/10 px-3 py-1.5 text-xs font-semibold text-[#e8eeee]">{filteredBlogs.length} articles</span>
            </div>

            {loading ? (
              <div className="px-6 py-16 text-center text-[#98a4a6]">Loading blogs...</div>
            ) : filteredBlogs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-[#0b0f10] text-xs uppercase tracking-wider text-[#98a4a6]">
                    <tr>
                      {["Article", "Author", "Category", "Date", "Status"].map((heading) => (
                        <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                      ))}
                      <th className="px-5 py-4 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredBlogs.map((blog) => (
                      <tr key={blog.id} className="transition hover:bg-white/[0.03]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {blog.image ? (
                              <img src={imageUrl(blog.image)} alt={blog.title || "Blog cover"} className="h-12 w-16 rounded-lg object-cover" />
                            ) : (
                              <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-[#ffd21c]/10 text-[#e8eeee]"><ImageIcon size={20} /></div>
                            )}
                            <div className="max-w-xs">
                              <p className="font-semibold text-[#e8eeee]">{blog.title || "Untitled Article"}</p>
                              <p className="mt-1 truncate text-xs text-[#748184]">{blog.description || "No description"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-[#b8c2c3]">{blog.author || "—"}</td>
                        <td className="px-5 py-4">
                          <span className="inline-block rounded-full bg-[#ffd21c]/10 px-3 py-1.5 text-xs font-medium text-[#e8eeee]">{blog.category || "Uncategorized"}</span>
                        </td>
                        <td className="px-5 py-4 text-sm text-[#98a4a6]">{formatDateForDisplay(blog.date)}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${blog.status === "published" ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-[#e8eeee]"}`}>
                            {blog.status || "draft"}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => handleEdit(blog)} aria-label={`Edit ${blog.title || "article"}`} className="rounded-lg border border-white/10 p-2.5 text-[#b8c2c3] transition hover:border-[#ffd21c]/30 hover:bg-[#ffd21c]/10 hover:text-[#ffd21c]">
                              <Pencil size={16} />
                            </button>
                            <button type="button" onClick={() => handleDelete(blog.id)} aria-label={`Delete ${blog.title || "article"}`} className="rounded-lg border border-white/10 p-2.5 text-[#98a4a6] transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400">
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
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffd21c]/10 text-[#ffd21c]"><BookOpen size={25} /></div>
                <h3 className="font-semibold text-white">No articles to display</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#98a4a6]">
                  {search ? "No articles match your search. Try another keyword." : "Create your first blog article using the editor below."}
                </p>
                {!search && (
                  <button type="button" onClick={openCreateForm} className="mt-5 inline-flex items-center gap-2 font-semibold text-[#ffd21c] transition hover:text-[#ffe066]">
                    <Plus size={17} /> Create a blog
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        <section id="create-article" className="scroll-mt-8">
          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold tracking-wider text-[#e8eeee]">CONTENT EDITOR</p>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">{editingId !== null ? "Edit Article" : "Create a New Article"}</h2>
            <p className="mt-2 text-sm leading-6 text-[#98a4a6]">Write, edit and publish articles directly to your website.</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSubmit("published"); }} className="rounded-2xl border border-white/10 bg-[#12181a] p-6 shadow-xl shadow-black/10 md:p-9">
            <div className="space-y-7">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Blog ID</label>
                  <input type="number" value={form.id ?? ""} readOnly placeholder="Generated automatically" className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#748184] outline-none" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Publication Date</label>
                  <input type="date" required value={form.date} onChange={(e) => updateField("date", e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Blog Title *</label>
                <input type="text" required value={form.title} onChange={(e) => updateField("title", e.target.value)} placeholder="Give your blog a compelling title" className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Blog URL Slug *</label>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0f10] px-4">
                  <span className="shrink-0 text-sm text-[#748184]">/</span>
                  <input type="text" required value={form.slug} onChange={(e) => updateField("slug", createSlug(e.target.value))} placeholder="your-blog-url" className="w-full bg-transparent py-3.5 text-sm text-[#e8eeee] outline-none placeholder:text-[#697476]" />
                </div>
                <p className="mt-1 text-xs text-[#748184]">Automatically generated from the title. You can edit it.</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Author Name</label>
                  <input type="text" value={form.author} onChange={(e) => updateField("author", e.target.value)} placeholder="Enter author name" className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Categories *</label>
                  <input type="text" required value={form.category} onChange={(e) => updateField("category", e.target.value)} placeholder="SEO, Digital Marketing" className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
                  <p className="mt-1 text-xs text-[#748184]">Separate multiple categories with commas.</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Tags</label>
                  <input type="text" value={form.tags} onChange={(e) => updateField("tags", e.target.value)} placeholder="SEO, Website Development, Business" className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
                  <p className="mt-1 text-xs text-[#748184]">Separate tags with commas.</p>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Reading Time</label>
                  <input type="text" value={form.read_time} onChange={(e) => updateField("read_time", e.target.value)} placeholder="5 min read" className="w-full rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Description</label>
                <textarea rows={3} value={form.description} onChange={(e) => updateField("description", e.target.value)} placeholder="Write a short description of your blog..." className="w-full resize-y rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm leading-6 text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Blog Excerpt</label>
                <textarea rows={3} value={form.excerpt} onChange={(e) => updateField("excerpt", e.target.value)} placeholder="Write a short preview that appears on your blog listing page..." className="w-full resize-y rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm leading-6 text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Blog Content *</label>
                <textarea rows={12} required value={form.content} onChange={(e) => updateField("content", e.target.value)} placeholder="Write your complete blog content here. You can enter HTML headings and paragraphs if your blog detail page renders HTML." className="w-full resize-y rounded-xl border border-white/10 bg-[#0b0f10] px-4 py-3.5 text-sm leading-7 text-[#e8eeee] outline-none transition placeholder:text-[#697476] focus:border-[#ffd21c] focus:ring-4 focus:ring-[#ffd21c]/10" />
                <p className="mt-1 text-xs text-[#748184]">Content is saved in the database as LONGTEXT.</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Cover Image</label>
                <div className="rounded-xl border border-dashed border-white/10 bg-[#0b0f10] p-5">
                  {form.image ? (
                    <div className="space-y-4">
                      <img src={imageUrl(form.image)} alt={form.title || "Cover preview"} className="max-h-64 w-full rounded-xl border border-white/10 object-cover" />
                      <div className="flex flex-wrap gap-3">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#12181a] px-4 py-2.5 text-sm font-semibold text-[#d1d9da] transition hover:border-[#ffd21c]/30 hover:bg-[#ffd21c]/5">
                          <ImageIcon size={17} /> Change Image
                          <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" disabled={uploading} onChange={handleImageChange} />
                        </label>
                        <button type="button" onClick={() => updateField("image", "")} className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-[#12181a] px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-400/10">Remove Image</button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer flex-col items-center justify-center gap-3 py-7 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ffd21c]/10 text-[#e8eeee]"><ImageIcon size={24} strokeWidth={1.7} /></div>
                      <div>
                        <p className="text-sm font-semibold text-[#e8eeee]">Upload your blog cover image</p>
                        <p className="mt-1 text-xs text-[#98a4a6]">PNG, JPG, or WebP · Maximum 5 MB</p>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-xl bg-[white] px-5 py-2.5 text-sm font-semibold text-[#111516] transition hover:bg-[#e8eeee]"><Upload size={17} /> Choose Image</span>
                      <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" disabled={uploading} onChange={handleImageChange} />
                    </label>
                  )}
                  {uploading && <p className="mt-4 text-center text-sm text-[#e8eeee]">Uploading image...</p>}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#e8eeee]">Blog Status</label>
                <p className="text-sm leading-6 text-[#98a4a6]">Save Draft stores the blog as a draft. Publish Blog makes it available through your public blog API.</p>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
                <button type="button" disabled={saving || uploading} onClick={() => handleSubmit("draft")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0b0f10] px-5 py-3 text-sm font-semibold text-[#d1d9da] transition hover:border-white/20 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50">
                  <Save size={17} /> {saving ? "Saving..." : "Save Draft"}
                </button>
                <button type="submit" disabled={saving || uploading} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[white] px-6 py-3 text-sm font-semibold text-[#111516] shadow-sm transition hover:bg-[#e8eeee] disabled:cursor-not-allowed disabled:opacity-50">
                  <Send size={17} /> {saving ? "Saving..." : editingId !== null ? "Update Blog" : "Publish Blog"}
                </button>
                {editingId !== null && (
                  <button type="button" onClick={resetForm} disabled={saving} className="inline-flex items-center justify-center rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-[#b8c2c3] transition hover:bg-white/5 hover:text-white">Cancel Edit</button>
                )}
              </div>
            </div>
          </form>
        </section>

        <footer className="border-t border-white/10 py-6 text-center text-sm text-[#748184]">
          © {new Date().getFullYear()} Rodez Web Technologies. Admin Dashboard.
        </footer>
      </main>
    </div>
  );
}