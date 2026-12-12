export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-[1440px] animate-pulse px-4 pt-16 md:px-10" role="status" aria-label="Loading kit">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="cut-corner aspect-square bg-ink-2 lg:col-span-7" />
        <div className="space-y-5 lg:col-span-5">
          <div className="h-3 w-24 bg-ink-3" />
          <div className="h-16 w-4/5 bg-ink-3" />
          <div className="h-10 w-32 bg-ink-3" />
          <div className="h-24 w-full bg-ink-2" />
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-14 bg-ink-2" />
            ))}
          </div>
          <div className="h-14 w-full bg-ink-3" />
        </div>
      </div>
    </div>
  );
}
