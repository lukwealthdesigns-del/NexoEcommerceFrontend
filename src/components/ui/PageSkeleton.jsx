export default function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto w-full p-4 space-y-4" role="status" aria-label="Loading">
      <div className="h-8 w-1/3 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="h-36 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />)}
      </div>
    </div>
  );
}
