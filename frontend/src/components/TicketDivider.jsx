export default function TicketDivider() {
  return (
    <div className="relative flex items-center px-3" style={{ overflow: "visible" }}>
      <div className="absolute left-0 -translate-x-1/2 w-5 h-5 rounded-full bg-stone-50" />
      <div className="flex-1 border-t-2 border-dashed border-slate-300" />
      <div className="absolute right-0 translate-x-1/2 w-5 h-5 rounded-full bg-stone-50" />
    </div>
  );
}
