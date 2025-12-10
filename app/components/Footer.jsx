// "use client";

// import Link from "next/link";
// import Image from "next/image";

// export default function Footer() {
//   return (
//     <footer className="bg-slate-900 text-slate-200 pt-12 pb-6">
//       <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

//         {/* About Us */}
//         <div>
//           <h3 className="text-sm font-semibold mb-3">About Us</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <Link href="#about" className="hover:text-white">
//                 Our Story
//               </Link>
//             </li>
//             <li>
//               <Link href="#team" className="hover:text-white">
//                 Who We Are
//               </Link>
//             </li>
//             <li>
//               <Link href="#testimonials" className="hover:text-white">
//                 Testimonials
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Policies */}
//         <div>
//           <h3 className="text-sm font-semibold mb-3">Policies</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <Link href="#privacy" className="hover:text-white">
//                 Privacy Policy
//               </Link>
//             </li>
//             <li>
//               <Link href="#terms" className="hover:text-white">
//                 Terms & Conditions
//               </Link>
//             </li>
//             <li>
//               <Link href="#shipping" className="hover:text-white">
//                 Shipping Policy
//               </Link>
//             </li>
//             <li>
//               <Link href="#return" className="hover:text-white">
//                 Refund & Return Policy
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Support */}
//         <div>
//           <h3 className="text-sm font-semibold mb-3">Support</h3>
//           <ul className="space-y-2 text-sm">
//             <li>
//               <Link href="#contact" className="hover:text-white">
//                 Contact Us
//               </Link>
//             </li>
//             <li>
//               <Link href="#faq" className="hover:text-white">
//                 FAQs
//               </Link>
//             </li>
//             <li>
//               <Link href="#track-order" className="hover:text-white">
//                 Track Order
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Logo & Branding */}
//         <div className="flex items-start justify-start">
//           <div className="flex flex-col items-start gap-2">
//             <Image
//               src="/logo.jpg" // Update with your correct logo file in public/
//               alt="Mounis Textiles"
//               width={60}
//               height={60}
//               className="rounded-full border border-white/20"
//             />
//             <p className="text-xs text-slate-400">© 2025 Mounis Textiles</p>
//           </div>
//         </div>
//       </div>

//       {/* Bottom small line */}
//       <div className="mt-10 border-t border-slate-700 pt-4 text-center text-xs text-slate-500">
//         Powered by Love ❤️ and Craftsmanship
//       </div>
//     </footer>
//   );
// }



"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-emerald-100 text-black pt-14 pb-0">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* About Us */}
        <div>
          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-emerald-700">
            About Us
          </h3>

          <p className="text-[14px] text-black/80 leading-relaxed mb-4">
            At Mounis Textiles, we bring premium dress materials, handlooms and
            ethnic collections crafted with love, quality and comfort to help you
            look elegant every day and on every special occasion.
          </p>
        </div>

        {/* Policies */}
        <div>
          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-emerald-700">
            Policies
          </h3>
          <ul className="space-y-2 text-[14px] text-black/90">
            <li>
              <Link href="#privacy" className="hover:text-emerald-700">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#terms" className="hover:text-emerald-700">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="#shipping" className="hover:text-emerald-700">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="#return" className="hover:text-emerald-700">
                Refund & Return Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-emerald-700">
            Support
          </h3>
          <ul className="space-y-2 text-[14px] text-black/90">
            <li>
              <Link href="#contact" className="hover:text-emerald-700">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="#faq" className="hover:text-emerald-700">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="#track-order" className="hover:text-emerald-700">
                Track Order
              </Link>
            </li>
          </ul>
        </div>

        {/* Logo & Brand */}
        <div className="flex items-start justify-start md:justify-end">
          <div className="flex flex-col items-start md:items-end gap-2">
            <Image
              src="/logo.jpg"
              alt="Mounis Textiles"
              width={60}
              height={60}
              className="rounded-full border border-emerald-700 shadow-md"
            />
            <p className="text-[13px] text-black/80">
              © 2025 Mounis Textiles
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Line (White background only) */}
      <div className="mt-10 bg-white pt-4 pb-4 text-center text-xs text-black/70">
        Powered by ❤️ Mounis Textiles | Elegant & Authentic Collections
      </div>
    </footer>
  );
}
