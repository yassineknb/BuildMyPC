export default function Loading() {
  return (
    <div className="container-page py-10" aria-busy="true" aria-label="Chargement">
      <div className="h-3 w-28 rounded-full bg-[var(--elevated)]" />
      <div className="mt-4 h-10 w-full max-w-xl rounded-xl bg-[var(--elevated)]" />
      <div className="mt-3 h-3 w-full max-w-2xl rounded-full bg-[var(--elevated)]" />
      <div className="mt-3 h-3 w-2/3 max-w-lg rounded-full bg-[var(--elevated)]" />
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-24 rounded-2xl border border-line bg-[var(--surface)]" />)}</div>
      <div className="mt-4 grid gap-3 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <div key={index} className="h-44 rounded-2xl border border-line bg-[var(--surface)]" />)}</div>
    </div>
  );
}
