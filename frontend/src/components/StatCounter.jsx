import { useState, useEffect } from "react";

export default function StatCounter({ value, label }) {
  const numeric = parseInt(String(value).replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = String(value).replace(/[0-9,]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 40;
    const id = setInterval(() => {
      frame++;
      setCount(Math.round((numeric * frame) / totalFrames));
      if (frame >= totalFrames) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, [numeric]);

  return (
    <div>
      <div className="font-serif text-4xl sm:text-5xl text-white">
        {count.toLocaleString("en-US")}
        {suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}
