export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 flex items-center justify-between gap-4 text-sm text-red-700">
      <span>{message || "Something went wrong. Please try again."}</span>
      {onRetry && (
        <button
          onClick={onRetry}
          className="shrink-0 text-xs font-semibold underline underline-offset-2 hover:text-red-900"
        >
          Retry
        </button>
      )}
    </div>
  );
}
