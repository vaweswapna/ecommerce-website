





// "use client";

// import Image from "next/image";
// import { lato } from "../fonts"; // <-- import Lato font

// export default function NewArrivals() {
//   const products = [
//     { id: 1, name: "Kanchipuram Soft Silk Saree", price: "₹3,499", image: "/images/product1.jpg" },
//     { id: 2, name: "Banarasi Wedding Saree", price: "₹4,299", image: "/images/product2.jpg" },
//     { id: 3, name: "Pochampally Ikat Saree", price: "₹2,899", image: "/images/product3.jpg" },
//     { id: 4, name: "Designer Party Wear Saree", price: "₹3,199", image: "/images/product4.jpg" },
//   ];

//   return (
//     <section className={`py-16 bg-white ${lato.className}`}>
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800">New Arrivals</h2>
//         <p className="text-gray-500 mt-2">Latest collections added to our store</p>
//       </div>

//       {/* Product Grid */}
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//         {products.map((item) => (
//           <div
//             key={item.id}
//             className="group border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
//           >
//             {/* Entire Image Visible */}
//             <div className="relative h-64 w-full bg-gray-50 flex items-center justify-center overflow-hidden">
//               <Image
//                 src={item.image}
//                 alt={item.name}
//                 fill
//                 className="object-contain p-2 transition-all duration-300 group-hover:scale-105"
//               />
//             </div>

//             {/* Product Info */}
//             <div className="p-4">
//               <h3 className="text-gray-800 font-semibold text-lg leading-tight">{item.name}</h3>
//               <p className="text-pink-600 font-bold mt-2">{item.price}</p>

//               <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-all">
//                 View Details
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
import { lato } from "../fonts";

export default function NewArrivals() {
  const products = [
    { id: 1, name: "Kanchipuram Soft Silk Saree", price: "₹3,499", image: "/images/product1.jpg" },
    { id: 2, name: "Banarasi Wedding Saree", price: "₹4,299", image: "/images/product2.jpg" },
    { id: 3, name: "Pochampally Ikat Saree", price: "₹2,899", image: "/images/product3.jpg" },
    { id: 4, name: "Designer Party Wear Saree", price: "₹3,199", image: "/images/product4.jpg" },
  ];

  // Triple loop for perfect seamless effect
  const scrollingItems = [...products, ...products, ...products];

  return (
    <section className={`py-16 bg-white ${lato.className}`}>
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">New Arrivals</h2>
        <p className="text-gray-500 mt-2">Latest collections added to our store</p>
      </div>

      {/* Scroller */}
      <div className="scroller overflow-hidden">
        <div className="scroller-content flex gap-8 w-max">
          {scrollingItems.map((item, index) => (
            <div
              key={index}
              className="group min-w-[250px] border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 w-full bg-gray-50 flex items-center justify-center overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2 transition-all duration-300 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-gray-800 font-semibold text-lg leading-tight">{item.name}</h3>
                <p className="text-pink-600 font-bold mt-2">{item.price}</p>

                <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-all">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
