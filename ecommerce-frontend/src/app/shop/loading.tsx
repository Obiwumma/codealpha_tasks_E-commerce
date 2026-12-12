export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-[1440px] animate-pulse px-4 pt-16 md:px-10" role="status" aria-label="Loading kits">
      <div className="h-3 w-28 bg-ink-3" />
      <div className="mt-6 h-28 w-2/3 bg-ink-2" />
      <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="cut-corner aspect-[4/5] bg-ink-2" />
            <div className="mt-4 h-4 w-3/4 bg-ink-3" />
          </div>
        ))}
      </div>
    </div>
  );
}
