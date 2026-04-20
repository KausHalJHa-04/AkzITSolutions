export function SkeletonCard() {
  return (
    <div className="p-6 rounded-2xl bg-gray-100 animate-pulse space-y-3">
      <div className="h-4 bg-gray-300 rounded w-2/3"></div>
      <div className="h-3 bg-gray-200 rounded w-full"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6"></div>
    </div>
  );
}