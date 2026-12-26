export default function Loading() {
  return (
    <div className="container-page py-10" role="status" aria-live="polite">
      <div className="page-loader__bar" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="skeleton h-28 rounded-2xl" />
        <div className="skeleton h-28 rounded-2xl" />
        <div className="skeleton h-28 rounded-2xl" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}