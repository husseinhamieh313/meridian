import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { toursApi } from "../../services/api";
import { adminApi } from "../../services/adminApi";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

const EMPTY = {
  code:"", title:"", destination_id:"", category:"Adventure",
  duration_days:"", group_min:"2", group_max:"16",
  price:"", cover_image:"", is_new:0,
};

export default function AdminTours() {
  const { data, loading, error, refetch } = useFetch(() => toursApi.getAll({ limit: 100 }), []);
  const tours = data?.data || [];
  const [modal, setModal]   = useState(null); // null | "add" | tour object
  const [form,  setForm]    = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [formErr, setFormErr] = useState("");

  function openAdd()  { setForm(EMPTY); setFormErr(""); setModal("add"); }
  function openEdit(t){ setForm({ ...t, destination_id: t.destination_id || "" }); setFormErr(""); setModal(t); }
  function closeModal(){ setModal(null); }

  function upd(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  async function save() {
    if (!form.title || !form.price || !form.destination_id) {
      setFormErr("Title, destination and price are required."); return;
    }
    setSaving(true); setFormErr("");
    try {
      if (modal === "add") {
        await adminApi.createTour(form);
      } else {
        await adminApi.updateTour(modal.id, form);
      }
      refetch(); closeModal();
    } catch(e) {
      setFormErr(e?.response?.data?.message || "Save failed.");
    } finally { setSaving(false); }
  }

  async function remove(id) {
    if (!window.confirm("Deactivate this tour?")) return;
    try { await adminApi.deleteTour(id); refetch(); }
    catch(e) { alert(e?.response?.data?.message || "Failed."); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tours</h1>
          <p className="text-slate-500 text-sm mt-1">Manage all tour packages.</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Plus className="w-4 h-4" /> Add tour
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["Cover","Title","Destination","Category","Days","Price","Rating","Status","Actions"].map((h) => (
                  <th key={h} className="text-left text-xs uppercase tracking-wide text-slate-500 px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? Array.from({length:5}).map((_,i) => (
                <tr key={i} className="animate-pulse">
                  {Array.from({length:9}).map((__,j) => (
                    <td key={j} className="px-4 py-3"><div className="h-3 bg-slate-200 rounded w-16"/></td>
                  ))}
                </tr>
              )) : tours.length === 0 ? (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-slate-400">No tours yet.</td></tr>
              ) : tours.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <img src={t.cover_image} alt="" className="w-12 h-10 object-cover rounded-lg" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900 max-w-[160px] truncate">{t.title}</div>
                    <div className="text-xs text-slate-400 font-mono">{t.code}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{t.destination_name}</td>
                  <td className="px-4 py-3"><span className="text-xs bg-sky-100 text-cyan-800 px-2 py-0.5 rounded-full">{t.category}</span></td>
                  <td className="px-4 py-3 text-slate-600">{t.duration_days}d</td>
                  <td className="px-4 py-3 font-medium text-slate-900">${Number(t.price).toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-600">{t.rating} ({t.review_count})</td>
                  <td className="px-4 py-3">
                    <span className={"text-xs px-2 py-0.5 rounded-full " + (t.is_active ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500")}>
                      {t.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(t)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-900 transition-colors"><Pencil className="w-3.5 h-3.5"/></button>
                      <button onClick={() => remove(t.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-slate-500 hover:text-red-600 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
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
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">{modal === "add" ? "Add tour" : "Edit tour"}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-900"><X className="w-5 h-5"/></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                ["title",          "Title",           "text"],
                ["code",           "Code (e.g. MRD-SNT07)", "text"],
                ["destination_id", "Destination ID",  "number"],
                ["price",          "Price ($)",        "number"],
                ["duration_days",  "Duration (days)", "number"],
                ["group_min",      "Min group size",  "number"],
                ["group_max",      "Max group size",  "number"],
                ["cover_image",    "Cover image URL", "text"],
              ].map(([k, label, type]) => (
                <div key={k}>
                  <label className="text-xs uppercase tracking-wide text-slate-500">{label}</label>
                  <input type={type} value={form[k] || ""} onChange={(e) => upd(k, e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm focus:outline-none focus:border-amber-500"/>
                </div>
              ))}
              <div>
                <label className="text-xs uppercase tracking-wide text-slate-500">Category</label>
                <select value={form.category} onChange={(e) => upd("category", e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2.5 mt-1 text-sm bg-white focus:outline-none focus:border-amber-500">
                  {["Adventure","Luxury","Family","Honeymoon","Cultural","Budget"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_new" checked={!!form.is_new} onChange={(e) => upd("is_new", e.target.checked ? 1 : 0)} className="rounded"/>
                <label htmlFor="is_new" className="text-sm text-slate-700">Mark as new</label>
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