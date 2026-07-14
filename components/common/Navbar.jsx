import Link from "next/link";
export default function Navbar() {
  return (
 <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
  <div className="max-w-[1400px] mx-auto h-[70px] px-6 flex items-center justify-between">
    {/* Logo */}
    <a href="index.html" className="flex items-center gap-2">
      <svg
        className="w-6 h-6 text-red-600"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
      </svg>
      <span className="text-xl font-bold text-red-600">SuggestMYCollege</span>
    </a>
    {/* Desktop Navigation */}
    <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
      <Link href="#" className="flex flex-col items-center text-red-600">
        <svg
          className="w-4 h-4 mb-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <circle cx={11} cy={11} r={7} />
          <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
        </svg>
        SEARCH COLLEGES
        <span className="block w-full h-0.5 mt-1 bg-red-600" />
      </Link>
      <Link
        href="/compare"
        target="_blank"
        className="hover:text-red-600 transition"
      >
        COMPARE
      </Link>
      <Link
        href="/rank-predictor"
        target="_blank"
        className="hover:text-red-600 transition"
      >
        RANK PREDICTOR
      </Link>
      <Link
        href="/institutions"
        target="_blank"
        className="hover:text-red-600 transition"
      >
        INSTITUTIONS
      </Link>
      <Link
        href="/mock-test"
        target="_blank"
        className="hover:text-red-600 transition"
      >
        MOCK TEST
      </Link>
    </nav>
    {/* Right Side */}
    <div className="flex items-center gap-4">
      <button className="hidden md:block bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full font-semibold transition">
        Sign In
      </button>
      {/* Mobile Menu Button */}
      <button
        id="mobileMenuBtn"
        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </div>
  </div>
</header>

  );
}
