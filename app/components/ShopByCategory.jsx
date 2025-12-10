// "use client";

// import Image from "next/image";

// export default function ShopByCategory() {
//   const product = [
//     {
//       id: 1,
//       name: "Soft Silk Sarees",
//       image: "/images/product1.jpg",
//     },
//     {
//       id: 2,
//       name: "Banarasi Sarees",
//       image: "/images/product2.jpg",
//     },
//     {
//       id: 3,
//       name: "Pochampally Ikat",
//       image: "/images/product3.jpg",
//     },
//     {
//       id: 4,
//       name: "Party Wear Sarees",
//       image: "/images/product4.jpg",
//     },
//     {
//       id: 5,
//       name: "Bridal Collection",
//       image: "/images/product5.jpg",
//     },
//     {
//       id: 6,
//       name: "Daily Wear Sarees",
//       image: "/images/product1.jpg",
//     },
//     {
//       id: 7,
//       name: "Office Wear Sarees",
//       image: "/images/product2.jpg",
//     },
//     {
//       id: 8,
//       name: "Office Wear Sarees",
//       image: "/images/product3.jpg",
//     },
//     {
//       id: 9,
//       name: "Office Wear Sarees",
//       image: "/images/product4.jpg",
//     },
//     {
//       id: 10,
//       name: "Office Wear Sarees",
//       image: "/images/product5.jpg",
//     },
//     {
//       id: 11,
//       name: "Office Wear Sarees",
//       image: "/images/product2.jpg",
//     },
//     {
//       id: 12,
//       name: "Office Wear Sarees",
//       image: "/images/product3.jpg",
//     },
    
    
//   ];

//   return (
//     <section className="py-16 bg-gray-50">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
//           Shop by Category
//         </h2>
//         <p className="text-gray-500 mt-2">
//           Explore your favorite saree styles
//         </p>
//       </div>

//       {/* Categories Grid */}
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//         {product.map((pro) => (
//           <div
//             key={pro.id}
//             className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white"
//           >
//             {/* Image */}
//             <div className="relative h-40 w-full flex items-center justify-center bg-gray-100 overflow-hidden">
//               <Image
//                 src={pro.image}
//                 alt={pro.name}
//                 fill
//                 className="object-contain p-2 group-hover:scale-105 transition duration-300"
//               />
//             </div>

//             {/* Category Name */}
//             <div className="text-center p-3">
//               <h3 className="font-semibold text-gray-800 text-sm md:text-base">
//                 {pro.name}
//               </h3>
//             </div>

//             {/* Hover Overlay */}
//             <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
//               <button className="text-white text-sm bg-pink-600 px-4 py-1.5 rounded-md shadow-md hover:bg-pink-700">
//                 View
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";

export default function ShopByCategory() {
  const product = [
    { id: 1, name: "Soft Silk Sarees", image: "/images/product1.jpg" },
    { id: 2, name: "Banarasi Sarees", image: "/images/product2.jpg" },
    { id: 3, name: "Pochampally Ikat", image: "/images/product3.jpg" },
    { id: 4, name: "Party Wear Sarees", image: "/images/product4.jpg" },
    { id: 5, name: "Bridal Collection", image: "/images/product5.jpg" },
    { id: 6, name: "Daily Wear Sarees", image: "/images/product1.jpg" },
    { id: 7, name: "Office Wear Sarees", image: "/images/product2.jpg" },
    { id: 8, name: "Khadi cotton Sarees", image: "/images/product3.jpg" },
    { id: 9, name: "chittinadu pattu Sarees", image: "/images/product4.jpg" },
    { id: 10, name: "Mangalagiri handloom Sarees", image: "/images/product5.jpg" },
    { id: 11, name: "Ikath Wear Sarees", image: "/images/product2.jpg" },
    { id: 12, name: "Fancy Wear Sarees", image: "/images/product3.jpg" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Shop by Category
        </h2>
        <p className="text-gray-500 mt-2">Explore your favorite saree styles</p>
      </div>

      {/* Round Images Only */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {product.map((pro) => (
          <div key={pro.id} className="text-center group">
            
            {/* ROUND IMAGE */}
            <div className="relative w-32 h-32 mx-auto rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
              <Image
                src={pro.image}
                alt={pro.name}
                fill
                className="object-cover transition duration-300 group-hover:scale-105 rounded-full"
              />
            </div>

            {/* NAME */}
            <h3 className="mt-3 font-semibold text-gray-800 text-sm md:text-base">
              {pro.name}
            </h3>

          </div>
        ))}
      </div>
    </section>
  );
}
