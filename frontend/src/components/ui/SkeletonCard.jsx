import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function SkeletonCard() {
  return (
    <SkeletonTheme
      baseColor="#1E293B"
      highlightColor="#334155"
      duration={1.2}
    >
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-2xl p-6 shadow-lg">
        <Skeleton 
          height={16} 
          width={120} 
          borderRadius={4}
          className="mb-4"
        />
        <Skeleton 
          height={40} 
          width={180} 
          borderRadius={4}
          className="mb-3"
        />
        <Skeleton 
          height={16} 
          width={100} 
          borderRadius={4}
        />
      </div>
    </SkeletonTheme>
  );
}