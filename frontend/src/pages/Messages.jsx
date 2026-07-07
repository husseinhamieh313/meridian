import { useState } from "react";
import { MessageSquare, Mail, MailOpen, ChevronRight } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import { useFetch } from "../hooks/useFetch";
import api from "../services/api";

const STATUS_COLORS = {
  new:     "bg-amber-100 text-amber-700",
  read:    "bg-slate-100 text-slate-600",
  replied: "bg-green-100 text-green-700",
};

function ThreadView({ contactId, onBack }) {
  const { data, loading } = useFetch(
    () => api.get(`/messages/${contactId}`), [contactId]
  );
  const messages = data?.data?.data || [];
  const contact  = data?.data?.contact || {};

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Thread header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 bg-stone-50">
        <button onClick={onBack} className="text-slate-500 hover:text-slate-900 transition-colors">
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div>
          <div className="font-semibold text-slate-900 text-sm">{contact.subject || "Message thread"}</div>
          <div className="text-xs text-slate-500 mt-0.5">
            Started {contact.created_at ? new Date(contact.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="px-5 py-5 space-y-4 min-h-[200px]">
        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />)}
          </div>
        ) : messages.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-8">No messages yet.</p>
        ) : messages.map((m) => (
          <div key={m.id} className={"flex " + (m.from_admin ? "justify-start" : "justify-end")}>
            <div className={
              "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed " +
              (m.from_admin
                ? "bg-amber-50 border border-amber-200 text-slate-800 rounded-tl-sm"
                : "bg-slate-900 text-white rounded-tr-sm")
            }>
              <p>{m.body}</p>
              <div className={"text-xs mt-1.5 " + (m.from_admin ? "text-amber-700" : "text-slate-400")}>
                {m.from_admin ? "Meridian Support" : "You"} ·{" "}
                {new Date(m.created_at).toLocaleString("en-US", {
                  month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info bar */}
      <div className="px-5 py-4 border-t border-slate-200 bg-stone-50">
        <p className="text-xs text-slate-500">
          To send a new message, use the{" "}
          <a href="/contact" className="text-amber-700 font-medium hover:text-amber-900">contact form</a>.
          Our team replies within one business day.
        </p>
      </div>
    </div>
  );
}

export default function Messages() {
  const [activeId, setActiveId] = useState(null);

  const { data, loading, error } = useFetch(() => api.get("/messages"), []);
  const threads = data?.data?.data || [];

  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="bg-slate-900 py-14">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Messages" }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">Messages</h1>
          <p className="text-slate-400 mt-2">Your conversations with our support team.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-10">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-6">{error}</div>
        )}

        {activeId ? (
          <ThreadView contactId={activeId} onBack={() => setActiveId(null)} />
        ) : (
          <div>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => <div key={i} className="bg-white rounded-2xl border border-slate-200 h-20 animate-pulse" />)}
              </div>
            ) : threads.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-1">No messages yet</h3>
                <p className="text-sm text-slate-500 mb-6">
                  Send us a message through the contact form and replies will appear here.
                </p>
                <a href="/contact"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors">
                  Contact us
                </a>
              </div>
            ) : (
              <div className="space-y-3">
                {threads.map((t) => (
                  <button key={t.id} onClick={() => setActiveId(t.id)}
                    className="w-full text-left bg-white rounded-2xl border border-slate-200 hover:border-amber-400 transition-colors p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={"w-9 h-9 rounded-full flex items-center justify-center shrink-0 " +
                          (t.unread_replies > 0 ? "bg-amber-100" : "bg-slate-100")}>
                          {t.unread_replies > 0
                            ? <Mail className="w-4 h-4 text-amber-600" />
                            : <MailOpen className="w-4 h-4 text-slate-400" />}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-slate-900 text-sm">
                            {t.subject || "Message to support"}
                            {t.unread_replies > 0 && (
                              <span className="ml-2 bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                {t.unread_replies} new
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {new Date(t.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={"text-[10px] px-2.5 py-1 rounded-full font-medium capitalize " +
                          (STATUS_COLORS[t.status] || "bg-slate-100 text-slate-500")}>
                          {t.status}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}