




// "use client";

// import { TruckIcon, UserGroupIcon, SparklesIcon } from "@heroicons/react/24/outline";

// export default function BrandHighlights() {
//   const items = [
//     { id: 1, title: "Weavers from India", icon: <SparklesIcon className="h-10 w-10 text-pink-600" /> },
//     { id: 2, title: "Expert Customer Support", icon: <UserGroupIcon className="h-10 w-10 text-pink-600" /> },
//     { id: 3, title: "Free Shipping in India", icon: <TruckIcon className="h-10 w-10 text-pink-600" /> },
//   ];

//   return (
//     <section className="py-8 bg-green-50">
//       <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
//         {items.map((item) => (
//           <div key={item.id} className="flex items-center space-x-4">
//             {/* Icon */}
//             {item.icon}

//             {/* Text */}
//             <span className="text-gray-800 font-medium text-lg md:text-xl">{item.title}</span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }




"use client";

import { TruckIcon, UserGroupIcon, SparklesIcon } from "@heroicons/react/24/outline";

export default function BrandHighlights() {
  const items = [
    { id: 1, title: "Weavers from India", icon: <SparklesIcon className="h-10 w-10 text-pink-600" /> },
    { id: 2, title: "Expert Customer Support", icon: <UserGroupIcon className="h-10 w-10 text-pink-600" /> },
    { id: 3, title: "Free Shipping in India", icon: <TruckIcon className="h-10 w-10 text-pink-600" /> },
  ];

  return (
    <section className="py-8 bg-green-50">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
        {items.map((item) => (
          <div key={item.id} className="flex items-center space-x-4">
            {item.icon}
            <span className="text-gray-800 font-medium text-lg md:text-xl">{item.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
