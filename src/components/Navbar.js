
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm px-8 py-4 flex flex-wrap justify-between items-center gap-4">
      <Link href="/" className="text-2xl font-bold text-[#765447]">
        🐾 PawCare AI
      </Link>

      <div className="flex flex-wrap gap-5 text-[#765447] font-medium">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/animals">Animals</Link>
        <Link href="/add-animal">Add Animal</Link>
        <Link href="/health">Health</Link>
        <Link href="/health-records">Health Records</Link>
        <Link href="/activity">Activity</Link>
        <Link href="/ai-insights">AI Insights</Link>
      </div>
    </nav>
  );
}
