// "use client";

// import Link from "next/link";

// export default function SecondaryBar() {
//   return (
//     <div className="border-b border-slate-200 bg-slate-50">
//       <div className="max-w-6xl mx-auto px-4">
//         <nav className="flex items-center gap-6 py-2 text-sm font-medium text-slate-700 overflow-x-auto">
//           <Link
//             href="#new-arrivals"
//             className="whitespace-nowrap hover:text-emerald-700"
//           >
//             New Arrivals
//           </Link>

//           <Link
//             href="#collections"
//             className="whitespace-nowrap hover:text-emerald-700"
//           >
//             All Collections
//           </Link>

//           <Link
//             href="#daily-lives"
//             className="whitespace-nowrap hover:text-emerald-700"
//           >
//             Daily Lives
//           </Link>
//         </nav>
//       </div>
//     </div>
//   );
// }





"use client";

import Link from "next/link";
import { useState } from "react";

export default function SecondaryBar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto px-4">
        <nav className="flex items-center gap-6 py-2 text-sm font-medium text-slate-700">
          
          {/* New Arrivals */}
          <Link
            href="#new-arrivals"
            className="hover:text-emerald-700"
          >
            New Arrivals
          </Link>

          {/* All Collections Dropdown */}
          <div
            className="relative cursor-pointer"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <span className="hover:text-emerald-700">
              All Collections ▾
            </span>

            {/* Dropdown Menu */}
            {open && (
              <div className="absolute left-0 top-full mt-2 w-56 bg-white shadow-lg rounded-lg border border-slate-200 z-50">
                <ul className="py-2 text-sm text-slate-700">
                  <li>
                    <Link
                      href="#cotton-handloom"
                      className="block px-4 py-2 hover:bg-slate-100"
                    >
                      Cottons & Handlooms
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#designer-readymade"
                      className="block px-4 py-2 hover:bg-slate-100"
                    >
                      Designer with Readymade Blouses
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#fancies"
                      className="block px-4 py-2 hover:bg-slate-100"
                    >
                      Fancies
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#new-arrivals-collection"
                      className="block px-4 py-2 hover:bg-slate-100"
                    >
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#shop-by-color"
                      className="block px-4 py-2 hover:bg-slate-100"
                    >
                      Shop by Color
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Daily Lives */}
          <Link
            href="#daily-lives"
            className="hover:text-emerald-700"
          >
            Daily Lives
          </Link>
        </nav>
      </div>
    </div>
  );
}
