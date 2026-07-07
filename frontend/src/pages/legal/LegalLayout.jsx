import Breadcrumb from "../../components/Breadcrumb";
import Seo from "../../components/Seo";
import brand from "../../config/brand";

export default function LegalLayout({ title, description, children }) {
  return (
    <div className="bg-stone-50 min-h-screen">
      <Seo title={title} description={description} />

      <div className="bg-slate-900 py-14">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: title }]} />
          <h1 className="font-serif text-3xl sm:text-4xl text-white">{title}</h1>
          <p className="text-slate-400 mt-2 text-sm">Last updated: {brand.legalLastUpdated}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
          <article className="prose-legal text-sm text-slate-700 leading-relaxed space-y-6">
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}

export function Section({ title, children }) {
  return (
    <section>
      <h2 className="font-serif text-xl text-slate-900 mb-3">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}