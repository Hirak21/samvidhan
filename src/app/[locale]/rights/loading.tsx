export default function RightsLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-8 w-8 rounded-lg bg-zinc-200" />
        <div className="h-8 w-48 rounded bg-zinc-200" />
      </div>
      <div className="h-5 w-64 rounded bg-zinc-200 mb-4" />
      <div className="grid gap-4 sm:grid-cols-2 mb-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-lg bg-zinc-100" />
        ))}
      </div>
      <div className="h-5 w-48 rounded bg-zinc-200 mb-4" />
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 rounded-lg bg-zinc-100" />
        ))}
      </div>
    </div>
  );
}
