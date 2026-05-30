export default function ConstitutionLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
      <div className="flex items-center gap-3 mb-10">
        <div className="h-8 w-8 rounded-lg bg-zinc-200" />
        <div className="h-8 w-64 rounded bg-zinc-200" />
      </div>
      {[1, 2, 3].map((section) => (
        <div key={section} className="mb-12">
          <div className="h-6 w-48 rounded bg-zinc-200 mb-4" />
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-20 rounded-lg bg-zinc-100" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
