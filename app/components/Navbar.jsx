// "use client";

// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
//       <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
//         {/* Logo / Brand */}
//         <Link href="/" className="text-xl font-bold tracking-tight">
//           <span className="text-emerald-700">Mounis</span>
//           <span className="text-slate-900">Textiles</span>
//         </Link>

//         {/* Nav options only */}
//         <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
//           <li>
//             <Link href="#collections" className="hover:text-emerald-700">
//               Collections
//             </Link>
//           </li>
//           <li>
//             <Link href="#new-arrivals" className="hover:text-emerald-700">
//               New Arrivals
//             </Link>
//           </li>
//           <li>
//             <Link href="#about" className="hover:text-emerald-700">
//               About
//             </Link>
//           </li>
//           <li>
//             <Link href="#contact" className="hover:text-emerald-700">
//               Contact
//             </Link>
//           </li>
//         </ul>

//         {/* Simple mobile menu icon (not functional yet) */}
//         <button className="md:hidden inline-flex items-center justify-center rounded-md border border-slate-300 px-2 py-1 text-xs">
//           Menu
//         </button>
//       </nav>
//     </header>
//   );
// }




"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LEFT: Search (icon only → expand on hover / focus) */}
        <div className="flex-1 flex items-center">
          <div className="relative group">
            <div className="flex items-center border border-slate-300 rounded-full bg-white px-2 py-1 w-9 group-hover:w-52 focus-within:w-52 transition-all duration-300 overflow-hidden">
              {/* Search icon (SVG) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 flex-shrink-0 text-slate-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
                />
              </svg>

              {/* Input appears on hover / focus */}
              <input
                type="text"
                placeholder="Search products"
                className="ml-2 w-full bg-transparent text-sm text-slate-700 outline-none opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200"
              />
            </div>
          </div>
        </div>

        {/* CENTER: Logo image + text under it */}
        <div className="flex flex-col items-center gap-1">
          {/* Replace /logo.png with your logo path */}
          <Image
            src="/logo.jpg"
            alt="Mounis Textiles"
            width={42}
            height={42}
            className="rounded-full border border-slate-200 object-cover"
          />
          <Link href="/" className="text-xs font-semibold tracking-wide text-slate-900">
            Mounis Textiles
          </Link>
        </div>

        {/* RIGHT: Wishlist, currency, account, cart */}
        <div className="flex-1 flex items-center justify-end gap-5 text-sm text-slate-800">
          {/* Heart / Wishlist */}
          <button className="inline-flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ff4b5c"
              strokeWidth={1.6}
            >
              <path
                d="M12.1 5.1 12 5l-.1.1C10.1 3.1 7.3 3.1 5.4 5c-1.9 1.9-1.9 4.9 0 6.8l6 6 6-6c1.9-1.9 1.9-4.9 0-6.8-1.9-1.9-4.7-1.9-6.3.1Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Currency / Country */}
          <span className="text-xs md:text-sm">IN (INR ₹)</span>

          {/* User icon */}
          <button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.4}
            >
              <circle cx="12" cy="8" r="3.3" />
              <path d="M5.5 19.2a6.5 6.5 0 0 1 13 0" strokeLinecap="round" />
            </svg>
          </button>

          {/* Cart with badge */}
          <button className="relative">
            {/* bag icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.4}
            >
              <path
                d="M6.5 9.5 7 18a1.5 1.5 0 0 0 1.5 1.4h7A1.5 1.5 0 0 0 17 18l.5-8.5h-11Z"
                strokeLinejoin="round"
              />
              <path
                d="M9 10V8.5a3 3 0 0 1 6 0V10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* badge */}
            <span className="absolute -top-2 -right-2 inline-flex items-center justify-center rounded-full bg-black text-white text-[10px] w-4 h-4">
              0
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
