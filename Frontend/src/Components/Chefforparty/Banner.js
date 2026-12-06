// import React from "react";

// const FoodBanner1 = () => {
//   return (
//     <div className="relative h-[350px]  bg-center" style={{ backgroundImage: "url('https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Rectangle_60_bfb1e0017f.png')" }}>
//       {/* Overlay */}
//       <div className="absolute inset-0 "></div>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4">
//         <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
//         What are you waiting for, when it’s
//         </h2>
//         <p className="text-6xl font-bold text-orange-500 mt-4">
//         Good Food. Good <br/> People Good Life.
//         </p>
//       </div>

//       {/* Floating Icons */}
      
      
//     </div>
//   );
// };

// export default FoodBanner1;







// import React from "react";

// // Image ka path sirf yahan badlo.
// // Jab tak asli image public/images/ me nahi rakhte, ye local slider image dikhegi.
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
//           What are you waiting for, when it’s
//         </h2>
//         <p className="text-4xl md:text-6xl font-bold text-orange-500 mt-4">
//           Good Food. Good <br /> People Good Life.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FoodBanner1;





// import React from "react";

// const BG = "/slider2.png";

// const FoodBanner1 = () => {
//   return (
//     <div
//       className="relative min-h-[350px] bg-cover bg-center"
//       style={{ backgroundImage: `url('${BG}')` }}
//     >
//       {/* Chocolate Brown Overlay */}
//       {/* <div className="absolute inset-0 bg-[#4B2E24]/75"></div>
//       <div className="absolute inset-0 bg-[#4B2E24]/30"></div> */}
//       {/* <div className="absolute inset-0 bg-[#4B2E24]/30"></div> */}
//       <div className="absolute inset-0 bg-[#4B2E24]/75"></div>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col justify-center items-center min-h-[350px] text-center text-white px-4">
//         <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
//           What are you waiting for, when it’s
//         </h2>

//         <p className="text-4xl md:text-6xl font-bold text-orange-500 mt-4">
//           Good Food. Good <br /> People Good Life.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default FoodBanner1;



import React from "react";

const FoodBanner1 = () => {
  return (
    <div className="bg-[#3d1f17] min-h-[350px]">
      <div className="flex flex-col justify-center items-center min-h-[350px] text-center text-white px-4">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-medium">
          What are you waiting for, when it’s
        </h2>

        <p className="text-4xl md:text-6xl font-bold text-[#ff8a00] mt-4 leading-tight">
          Good Food. Good <br /> People. Good Life.
        </p>
      </div>
    </div>
  );
};

export default FoodBanner1;