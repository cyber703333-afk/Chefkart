// import React from "react";

// const FoodBanner1 = () => {
//   return (
//     <div className="relative h-[350px]  bg-center" style={{ backgroundImage: "url('https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Rectangle_60_bfb1e0017f.png')" }}>
//       {/* Overlay */}
//       <div className="absolute inset-0 "></div>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4">
//         <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
//           What's better than your favourite food?
//         </h2>
//         <p className="text-6xl font-bold text-orange-500 mt-4">
//           Getting it cooked in<br/> your kitchen.
//         </p>
//       </div>

//       {/* Floating Icons */}
      
      
//     </div>
//   );
// };

// export default FoodBanner1;



// import React from "react";

// // Image ka path sirf yahan badlo.
// // Asli image public/images/ me rakho to yahan "/images/food-banner.png" kar dena.
// const BG = "/slider2.png";

// const FoodBanner1 = () => {
//   return (
//     <div
//       className="relative min-h-[350px] bg-cover bg-center"
//       style={{ backgroundImage: `url('${BG}')` }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/40"></div>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col justify-center items-center min-h-[350px] text-center text-white px-4">
//         <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
//           What's better than your favourite food?
//         </h2>
//         <p className="text-4xl md:text-6xl font-bold text-orange-500 mt-4">
//           Getting it cooked in
//           <br /> your kitchen.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FoodBanner1;



import React from "react";

const FoodBanner1 = () => {
  return (
    <div className="bg-[#3f2017] min-h-[350px] flex flex-col justify-center items-center text-center text-white px-4 py-16">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-medium">
        What's Better Than Your Favourite Food
      </h2>
      <p className="text-4xl md:text-6xl font-bold text-orange-500 mt-4 leading-tight">
        Getting it cooked in
        <br /> your kitchen.
      </p>
    </div>
  );
};

export default FoodBanner1;