export default function FilterPanel({ title, options, active, onChange }) {
  return (
    <div className="mb-6">
      <div className="text-xs uppercase tracking-wide text-slate-500 mb-3">{title}</div>
      <div className="flex flex-col gap-1.5">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={
              "text-left text-sm px-3 py-2 rounded-lg transition-colors " +
              (active === opt ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100")
            }
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
