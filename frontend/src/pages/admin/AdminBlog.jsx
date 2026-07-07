import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { blogApi } from "../../services/api";
import { adminApi } from "../../services/adminApi";
import { Plus, Pencil, Trash2, X, Check, Eye, EyeOff } from "lucide-react";

const EMPTY = { slug:"", title:"", category:"Guides", excerpt:"", body:"", cover_image:"", read_time:"5", is_published:0 };

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
}

export default function AdminBlog() {
  const { data, loading, error, refetch } = useFetch(() => blogApi.getAll({ limit: 100 }), []);
  const posts = data?.data || [];
  const [modal,   setModal]   = useState(null);
  const [form,    setForm]    = useState(EMPTY);
  const [saving,  setSaving]  = useState(false);
  const [formErr, setFormErr] = useState("");

  function openAdd()  { setForm(EMPTY); setFormErr(""); setModal("add"); }
  function openEdit(p){ setForm({ ...p, is_published: p.is_published || 0 }); setFormErr(""); setModal(p); }
  function closeModal(){ setModal(null); }
  function upd(k, v)  {
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === "title" && modal === "add") next.slug = slugify(v);
      return next;
    });
  }

  async function save() {
    if (!form.title || !form.body) { setFormErr("Title and body are required."); return; }
    setSaving(true); setFormErr("");
    try {
      if (modal === "add") await adminApi.createPost(form);
      else await adminApi.updatePost(modal.id, form);
      refetch(); closeModal();
    } catch(e) { setFormErr(e?.response?.data?.message || "Save failed."); }
    finally { setSaving(false); }
  }

  async function remove(id) {
    if (!window.confirm("Delete this post?")) return;
    try { await adminApi.deletePost(id); refetch(); }
    catch(e) { alert(e?.response?.data?.message || "Failed."); }
  }

  async function togglePublish(p) {
    try {
      await adminApi.updatePost(p.id, { is_published: p.is_published ? 0 : 1 });
      refetch();
    } catch(e) { alert(e?.response?.data?.message || "Failed."); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Blog</h1>
          <p className="text-slate-500 text-sm mt-1">Manage journal posts.</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Plus className="w-4 h-4"/> New post
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["Cover","Title","Category","Read time","Status","Actions"].map((h) => (
                  <th key={h} className="text-left text-xs uppercase tracking-wide text-slate-500 px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? Array.from({length:4}).map((_,i) => (
                <tr key={i} className="animate-pulse">
                  {Array.from({length:6}).map((__,j) => <td key={j} className="px-4 py-3"><div className="h-3 bg-slate-200 rounded w-20"/></td>)}
                </tr>
              )) : posts.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No posts yet.</td></tr>
              ) : posts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <img src={p.cover_image} alt="" className="w-12 h-10 object-cover rounded-lg"/>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900 max-w-[200px] truncate">{p.title}</div>
                    <div className="text-xs text-slate-400 font-mono truncate max-w-[200px]">{p.slug}</div>
                  </td>
                  <td className="px-4 py-3"><span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">{p.category}</span></td>
                  <td className="px-4 py-3 text-slate-600">{p.read_time} min</td>
                  <td className="px-4 py-3">
                    <span className={"text-xs px-2 py-0.5 rounded-full " + (p.is_published ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500")}>
                      {p.is_published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => togglePublish(p)} title={p.is_published ? "Unpublish" : "Publish"}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
                        {p.is_published ? <EyeOff className="w-3.5 h-3.5"/> : <Eye className="w-3.5 h-3.5"/>}
                      </button>
                      <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"><Pencil className="w-3.5 h-3.5"/></button>
                      <button onClick={() => remove(p.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-slate-500 hover:text-red-600 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">{modal === "add" ? "New post" : "Edit post"}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-900"><X className="w-5 h-5"/></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Title</label>
                <input value={form.title} onChange={(e) => upd("title", e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm focus:outline-none focus:border-amber-500"/>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Slug</label>
                <input value={form.slug} onChange={(e) => upd("slug", e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm font-mono focus:outline-none focus:border-amber-500"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wide text-slate-500">Category</label>
                  <select value={form.category} onChange={(e) => upd("category", e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm bg-white focus:outline-none focus:border-amber-500">
                    {["Trip prep","Guides","News"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wide text-slate-500">Read time (min)</label>
                  <input type="number" value={form.read_time} onChange={(e) => upd("read_time", e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm focus:outline-none focus:border-amber-500"/>
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Cover image URL</label>
                <input value={form.cover_image} onChange={(e) => upd("cover_image", e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm focus:outline-none focus:border-amber-500"/>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Excerpt</label>
                <textarea value={form.excerpt} onChange={(e) => upd("excerpt", e.target.value)} rows={2}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm focus:outline-none focus:border-amber-500"/>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Body (HTML)</label>
                <textarea value={form.body} onChange={(e) => upd("body", e.target.value)} rows={6}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm font-mono focus:outline-none focus:border-amber-500"/>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_pub" checked={!!form.is_published} onChange={(e) => upd("is_published", e.target.checked ? 1 : 0)} className="rounded"/>
                <label htmlFor="is_pub" className="text-sm text-slate-700">Publish immediately</label>
              </div>
              {formErr && <p className="text-sm text-red-600">{formErr}</p>}
            </div>
            <div className="flex gap-3 p-6 border-t border-slate-200">
              <button onClick={closeModal} className="flex-1 border border-slate-300 text-slate-700 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={save} disabled={saving}
                className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
                {saving ? "Saving…" : <><Check className="w-4 h-4"/> Save</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}