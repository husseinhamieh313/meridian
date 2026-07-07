import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { destinationsApi } from "../../services/api";
import { adminApi } from "../../services/adminApi";
import { Plus, Pencil, Trash2, X, Check, Star } from "lucide-react";

const EMPTY = { code:"", name:"", country:"", category:"Beach", blurb:"", image_url:"", from_price:"", rating:"", is_featured:0 };

export default function AdminDestinations() {
  const { data, loading, error, refetch } = useFetch(() => destinationsApi.getAll({ limit: 100 }), []);
  const destinations = data?.data || [];
  const [modal,   setModal]   = useState(null);
  const [form,    setForm]    = useState(EMPTY);
  const [saving,  setSaving]  = useState(false);
  const [formErr, setFormErr] = useState("");

  function openAdd()  { setForm(EMPTY); setFormErr(""); setModal("add"); }
  function openEdit(d){ setForm(d); setFormErr(""); setModal(d); }
  function closeModal(){ setModal(null); }
  function upd(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  async function save() {
    if (!form.name || !form.country || !form.code) { setFormErr("Code, name and country are required."); return; }
    setSaving(true); setFormErr("");
    try {
      if (modal === "add") await adminApi.createDestination(form);
      else await adminApi.updateDestination(modal.id, form);
      refetch(); closeModal();
    } catch(e) { setFormErr(e?.response?.data?.message || "Save failed."); }
    finally { setSaving(false); }
  }

  async function remove(id) {
    if (!window.confirm("Delete this destination?")) return;
    try { await adminApi.deleteDestination(id); refetch(); }
    catch(e) { alert(e?.response?.data?.message || "Failed."); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Destinations</h1>
          <p className="text-slate-500 text-sm mt-1">Manage travel destinations.</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Plus className="w-4 h-4"/> Add destination
        </button>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? Array.from({length:6}).map((_,i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 h-52 animate-pulse"/>
        )) : destinations.map((d) => (
          <div key={d.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group">
            <div className="relative h-36">
              <img src={d.image_url} alt={d.name} className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"/>
              <div className="absolute bottom-3 left-3 text-white">
                <div className="font-serif text-lg leading-none">{d.name}</div>
                <div className="text-xs text-white/70">{d.country}</div>
              </div>
              {d.is_featured === 1 && (
                <div className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Star className="w-2.5 h-2.5"/> Featured
                </div>
              )}
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <span className="text-xs bg-sky-100 text-cyan-800 px-2 py-0.5 rounded-full">{d.category}</span>
                <div className="text-sm font-semibold text-slate-900 mt-1">${Number(d.from_price).toLocaleString()} <span className="text-xs font-normal text-slate-400">from</span></div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(d)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"><Pencil className="w-3.5 h-3.5"/></button>
                <button onClick={() => remove(d.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-slate-500 hover:text-red-600 transition-colors"><Trash2 className="w-3.5 h-3.5"/></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">{modal === "add" ? "Add destination" : "Edit destination"}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-900"><X className="w-5 h-5"/></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                ["code",       "Code (3 letters, e.g. SNT)", "text"],
                ["name",       "Name",                        "text"],
                ["country",    "Country",                     "text"],
                ["blurb",      "Short description",           "text"],
                ["image_url",  "Image URL",                   "text"],
                ["from_price", "From price ($)",              "number"],
                ["rating",     "Rating (0-5)",                "number"],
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
                  {["Beach","Mountain","Cultural","Nature","City"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_featured" checked={!!form.is_featured} onChange={(e) => upd("is_featured", e.target.checked ? 1 : 0)} className="rounded"/>
                <label htmlFor="is_featured" className="text-sm text-slate-700">Featured on homepage</label>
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