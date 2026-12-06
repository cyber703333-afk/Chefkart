// import React from "react";

// const Carousel4= () => {
//   const slides = [
//     {
//       title: "What People Think About Us",
//       bgImage:
//         "https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FChefit_Hero_banner_f573fdf12c.webp&w=1920&q=75",
//     },
//   ];

//   return (
//     <div className="relative bg-[#fff9f2] w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center justify-center text-white bg-cover bg-center transition-all duration-500"
       
//       >
//         {/* Text Section */}
//         <div className="text-center p-6 md:p-16  rounded-lg">
//           <h1 className="text-3xl md:text-5xl text-black lg:text-6xl font-bold mt-3">
//           No open positions
//           </h1>
//           <p className="text-black text-center mt-5 text-3xl">We'll be accepting applications soon...</p>
          

//           <div className="mt-6">
            
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel4;




// import React from "react";

// const Carousel4 = () => {
//   const slides = [
//     {
//       title: "What People Think About Us",
//       bgImage: "/Chefit_Hero_banner_f573fdf12c.webp",
//     },
//   ];

//   return (
//     <div className="relative bg-[#fff9f2] w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center justify-center text-white bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: `url(${slides[0].bgImage})`,
//         }}
//       >
//         {/* Text Section */}
//         <div className="text-center p-6 md:p-16 rounded-lg">
//           <h1 className="text-3xl md:text-5xl text-black lg:text-6xl font-bold mt-3">
//             No open positions
//           </h1>

//           <p className="text-black text-center mt-5 text-3xl">
//             We'll be accepting applications soon...
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel4;



// import React from "react";

// // Asli banner mile to Frontend/public/chefit-banner.webp rakho
// // aur yahan "/chefit-banner.webp" kar do.
// const BG = "/image.png";

// const Carousel4 = () => {
//   return (
//     <div className="relative bg-[#fff9f2] w-full min-h-screen">
//       <div
//         className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center"
//         style={{ backgroundImage: `url("${BG}")` }}
//       >
//         {/* Safed overlay, taaki black text saaf padhe */}
//         <div className="absolute inset-0 bg-white/70" />

//         {/* Text Section */}
//         <div className="relative text-center p-6 md:p-16 rounded-lg">
//           <h1 className="text-3xl md:text-5xl text-black lg:text-6xl font-bold mt-3">
//             No open positions
//           </h1>

//           <p className="text-black text-center mt-5 text-2xl md:text-3xl">
//             We'll be accepting applications soon...
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel4;





import React from "react";

const Carousel4 = () => {
  return (
    <div className="relative bg-[#fff9f2] w-full min-h-screen">
      <div className="relative w-full min-h-screen flex items-center justify-center">
        {/* Text Section */}
        <div className="relative text-center p-6 md:p-16 rounded-lg">
          <h1 className="text-3xl md:text-5xl text-black lg:text-6xl font-bold mt-3">
            No open positions
          </h1>

          <p className="text-black text-center mt-5 text-2xl md:text-3xl">
            We'll be accepting applications soon...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Carousel4;