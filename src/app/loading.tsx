export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-12">
      <div className="skeleton h-9 w-64" />
      <div className="skeleton h-4 w-96 max-w-full" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="skeleton h-28" />
        <div className="skeleton h-28" />
        <div className="skeleton h-28" />
      </div>
      <div className="skeleton h-72 w-full" />
    </div>
  );
}
