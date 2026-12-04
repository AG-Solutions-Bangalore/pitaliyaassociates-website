export function PageLoader() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <span className="size-8 animate-spin rounded-full border-2 border-neutral-200 border-t-neutral-900" />
    </div>
  )
}
