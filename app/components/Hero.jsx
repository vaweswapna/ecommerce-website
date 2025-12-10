


// "use client";
// import { tangerine, lato } from '../fonts';
// import Link from "next/link";
// import Image from "next/image";

// export default function Hero() {
//   return (
//     <section className="relative h-[80vh] w-full overflow-hidden">
//       {/* FULL Background Image */}
//       <Image
//         src="/heroimg3.jpg" // Replace with your image in /public
//         alt="Mounis Textiles"
//         fill
//         priority
//         className="object-cover"
//       />

//       {/* LEFT DARK OVERLAY */}
//       <div className="absolute inset-y-0 left-0 w-1/2 bg-black/70 backdrop-blur-sm" />

//       {/* CONTENT ON LEFT SIDE */}
//       <div className="relative z-20 h-full max-w-6xl mx-auto flex items-center px-6">
//         <div className="text-white max-w-xl">
//           <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-emerald-300">
//             Premium Textile Store
//           </p>

//           <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
//             Elegant Dress Materials & Sarees for Every Occasion
//           </h1>

//           <p className="text-sm md:text-base text-gray-200 mb-6">
//             Discover beautiful fabrics, handlooms & designer wear crafted with
//             Indian tradition and everyday comfort in mind.
//           </p>

//           <div className="flex flex-wrap items-center gap-3">
//             <Link
//               href="#collections"
//               className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition"
//             >
//               Shop Now
//             </Link>

//             <Link
//               href="#new-arrivals"
//               className="inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium border border-white/50 hover:border-emerald-400 hover:text-emerald-300 transition"
//             >
//               New Arrivals
//             </Link>
//           </div>

//           <div className="mt-6 flex items-center gap-4 text-xs text-gray-300">
//             <span>✔ Quality Fabrics</span>
//             <span>✔ Cash on Delivery</span>
//             <span>✔ Easy Returns</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }





"use client";
import { tangerine, lato } from '../fonts';
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className={`relative h-[80vh] w-full overflow-hidden ${lato.className}`}>
      {/* FULL Background Image */}
      <Image
        src="/heroimg3.jpg"
        alt="Mounis Textiles"
        fill
        priority
        className="object-cover"
      />

      {/* LEFT DARK OVERLAY */}
      <div className="absolute inset-y-0 left-0 w-1/2 bg-black/70 backdrop-blur-sm" />

      {/* CONTENT ON LEFT SIDE */}
      <div className="relative z-20 h-full max-w-6xl mx-auto flex items-center px-6">
        <div className="text-white max-w-xl">

          {/* TOP SMALL TEXT */}
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-emerald-300">
            Premium Textile Store
          </p>

          {/* MAIN HEADING — Tangerine Font */}
          <h1 className={`${tangerine.className} text-4xl md:text-8xl font-bold leading-tight mb-4`}>
            Elegant Dress Materials & Sarees
          </h1>

          {/* SUB TEXT — Lato Font (default) */}
          <p className="text-sm md:text-base text-gray-200 mb-6">
            Discover beautiful fabrics, handlooms & designer wear crafted with
            Indian tradition and everyday comfort in mind.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#collections"
              className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              Shop Now
            </Link>

            <Link
              href="#new-arrivals"
              className="inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium border border-white/50 hover:border-emerald-400 hover:text-emerald-300 transition"
            >
              New Arrivals
            </Link>
          </div>

          {/* BOTTOM FEATURES */}
          <div className="mt-6 flex items-center gap-4 text-xs text-gray-300">
            <span>✔ Quality Fabrics</span>
            <span>✔ Cash on Delivery</span>
            <span>✔ Easy Returns</span>
          </div>

        </div>
      </div>
    </section>
  );
}
