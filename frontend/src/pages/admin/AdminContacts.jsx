import { useState } from "react";
import { Mail, MailOpen, MessageSquare, X, Loader, Check, Send } from "lucide-react";
import { useFetch } from "../../hooks/useFetch";
import { adminApi } from "../../services/adminApi";
import api from "../../services/api";

const STATUS_COLORS = {
  new:     "bg-amber-100 text-amber-700",
  read:    "bg-slate-100 text-slate-600",
  replied: "bg-green-100 text-green-700",
};

// ─── Thread Modal ─────────────────────────────────────────────
function ThreadModal({ contact, onClose, onReplied }) {
  const [reply,   setReply]   = useState("");
  const [sending, setSending] = useState(false);
  const [error,   setError]   = useState("");

  const { data, loading, refetch } = useFetch(
    () => api.get(`/admin/contacts/${contact.id}/messages`), [contact.id]
  );
  const messages = data?.data?.data || [];

  async function send() {
    if (!reply.trim()) { setError("Please write a reply."); return; }
    setSending(true);
    setError("");
    try {
      await api.post(`/admin/contacts/${contact.id}/reply`, { body: reply.trim() });
      setReply("");
      refetch();
      onReplied?.();
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to send reply.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 shrink-0">
          <div>
            <h3 className="font-semibold text-slate-900">{contact.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{contact.email} · {contact.subject || "No subject"}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message thread */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />)}
            </div>
          ) : messages.map((m) => (
            <div key={m.id}
              className={"flex " + (m.from_admin ? "justify-end" : "justify-start")}>
              <div className={
                "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed " +
                (m.from_admin
                  ? "bg-amber-600 text-white rounded-br-sm"
                  : "bg-slate-100 text-slate-800 rounded-bl-sm")
              }>
                <p>{m.body}</p>
                <div className={"text-xs mt-1.5 " + (m.from_admin ? "text-amber-100" : "text-slate-400")}>
                  {m.from_admin ? "You (Admin)" : contact.name} ·{" "}
                  {new Date(m.created_at).toLocaleString("en-US", {
                    month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reply box */}
        <div className="px-6 py-4 border-t border-slate-200 shrink-0">
          <textarea
            value={reply}
            onChange={(e) => { setReply(e.target.value); setError(""); }}
            rows={3}
            placeholder="Type your reply..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-none"
          />
          {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
          <div className="flex justify-end mt-3">
            <button
              onClick={send}
              disabled={sending || !reply.trim()}
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              {sending
                ? <><Loader className="w-4 h-4 animate-spin" /> Sending…</>
                : <><Send className="w-4 h-4" /> Send reply</>
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function AdminContacts() {
  const [filter,  setFilter]  = useState("all");
  const [thread,  setThread]  = useState(null);

  const { data, loading, error, refetch } = useFetch(
    () => adminApi.getContacts({ status: filter === "all" ? undefined : filter, limit: 100 }),
    [filter]
  );
  const contacts = data?.data || [];

  async function markAs(id, status) {
    try { await adminApi.updateContact(id, { status }); refetch(); }
    catch (e) { alert(e?.response?.data?.message || "Failed."); }
  }

  function openThread(c) {
    setThread(c);
    if (c.status === "new") markAs(c.id, "read");
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Contacts</h1>
        <p className="text-slate-500 text-sm mt-1">Messages from the contact form. Click any message to open the thread and reply.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {["all", "new", "read", "replied"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={"text-sm px-4 py-2 rounded-full border transition-colors capitalize " +
              (filter === s ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-600 hover:border-slate-500")}>
            {s}
          </button>
        ))}
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-4">{error}</div>}

      <div className="space-y-2">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 h-20 animate-pulse" />
          ))
        ) : contacts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
            No messages.
          </div>
        ) : contacts.map((c) => (
          <button key={c.id} onClick={() => openThread(c)}
            className="w-full text-left bg-white rounded-2xl border border-slate-200 hover:border-amber-400 transition-colors p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className={"w-8 h-8 rounded-full flex items-center justify-center shrink-0 " +
                  (c.status === "new" ? "bg-amber-100" : "bg-slate-100")}>
                  {c.status === "new"
                    ? <Mail className="w-4 h-4 text-amber-600" />
                    : <MailOpen className="w-4 h-4 text-slate-400" />}
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-slate-900 text-sm">{c.name}</div>
                  <div className="text-xs text-slate-400 truncate">{c.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={"text-[10px] px-2 py-0.5 rounded-full font-medium capitalize " +
                  (STATUS_COLORS[c.status] || "bg-slate-100 text-slate-500")}>
                  {c.status}
                </span>
                <MessageSquare className="w-4 h-4 text-slate-400" />
              </div>
            </div>
            {c.subject && <div className="text-sm text-slate-700 mt-2 font-medium truncate">{c.subject}</div>}
            <div className="text-xs text-slate-400 mt-1 truncate">{c.message}</div>
          </button>
        ))}
      </div>

      {thread && (
        <ThreadModal
          contact={thread}
          onClose={() => setThread(null)}
          onReplied={refetch}
        />
      )}
    </div>
  );
}