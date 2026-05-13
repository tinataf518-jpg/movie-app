export default function MovieSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden py-10 pl-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="flex-none w-64 aspect-[2/3] bg-gray-900 rounded-lg animate-pulse" />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="h-[80vh] w-full bg-gray-900 animate-pulse flex items-center px-8 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <span className="text-8xl font-black font-display italic">ETHIO MOVIE</span>
      </div>
      <div className="max-w-2xl space-y-4">
        <div className="h-4 w-32 bg-gray-800 rounded" />
        <div className="h-16 w-full bg-gray-800 rounded" />
        <div className="h-4 w-full bg-gray-800 rounded" />
        <div className="h-4 w-2/3 bg-gray-800 rounded" />
        <div className="flex gap-4 pt-4">
          <div className="h-12 w-32 bg-gray-800 rounded" />
          <div className="h-12 w-32 bg-gray-800 rounded" />
        </div>
      </div>
    </div>
  );
}
