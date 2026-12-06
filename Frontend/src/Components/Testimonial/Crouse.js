// import React from "react";

// const Carousel3 = () => {
//   const slides = [
//     {
//       title: "What People Think About Us",
//       bgImage:
//         "https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FChefit_Hero_banner_f573fdf12c.webp&w=1920&q=75",
//     },
//   ];

//   return (
//     <div className="relative w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center justify-center text-white bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: `url(${slides[0].bgImage})`,
//         }}
//       >
//         {/* Text Section */}
//         <div className="text-center p-6 md:p-16  rounded-lg">
//           <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-3">
//             What People Think About Us
//           </h1>
          

//           <div className="mt-6">
            
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel3;



// import React from "react";

// const Carousel3 = () => {
//   const slides = [
//     {
//       title: "What People Think About Us",
//       bgImage:
//         "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Chefit_Hero_banner_f573fdf12c.webp",
//     },
//   ];

//   return (
//     <div className="relative w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center justify-center text-white bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: `url(${slides[0].bgImage})`,
//         }}
//       >
//         {/* Text Section */}
//         <div className="text-center p-6 md:p-16 rounded-lg">
//           <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-3">
//             What People Think About Us
//           </h1>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel3;




// import React from "react";

// const Carousel3 = () => {
//   const slides = [
//     {
//       title: "What People Think About Us",
//       bgImage: "/Chefit_Hero_banner_f573fdf12c.webp",
//     },
//   ];

//   return (
//     <div className="relative w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center justify-center text-white bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: `url(${slides[0].bgImage})`,
//         }}
//       >
//         {/* Text Section */}
//         <div className="text-center p-6 md:p-16 rounded-lg">
//           <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-3">
//             What People Think About Us
//           </h1>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel3;




import React, { useEffect, useRef } from "react";

const Carousel3 = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play().catch((e) => console.log("play error:", e));
    }
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background video */}
      <video
        ref={videoRef}
        src="/testimonial-hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Text Section */}
      <div className="relative z-10 w-full h-full flex items-center justify-center text-white">
        <div className="text-center p-6 md:p-16 rounded-lg">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-3">
            What People Think About Us
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Carousel3;