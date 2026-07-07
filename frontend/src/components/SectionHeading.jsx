import Eyebrow from "./Eyebrow";

export default function SectionHeading({ eyebrow, title, sub, light }) {
  return (
    <div className="max-w-2xl mb-10">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={"font-serif text-3xl sm:text-4xl font-medium leading-tight " + (light ? "text-white" : "text-slate-900")}>
        {title}
      </h2>
      {sub && (
        <p className={"mt-3 text-base leading-relaxed " + (light ? "text-slate-300" : "text-slate-600")}>
          {sub}
        </p>
      )}
    </div>
  );
}
