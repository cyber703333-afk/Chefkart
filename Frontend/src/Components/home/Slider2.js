// import React from "react";

// const Carousel2 = () => {
//   const slides = [
//     {
//       title: "Trusted By 10K+ Households To Hire a Cook ",
//       description: "Most Trusted Platform for At-Home Cooking Services  .",
//       bgImage: "https://awgprivatechefs.com/wp-content/uploads/2021/05/nsplsh_b86635b484d2489d8e1d23806a8409de-mv2.jpg",
//     },
    
//   ];


//   return (
//     <div className="relative w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center text-white bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: 'url("https://thechefkart.com/_next/image?url=https:%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FWebsite_Homepage_banner_01_9ec160c34d.webp&w=3840&q=75")'
//         }}
        
//       >
//         {/* Text Section */}
//         <div className="w-full md:w-1/2 p-10 md:p-16 rounded-r-lg ml-4">
//           <h1 className="text-5xl  font-bold mt-3">Most Trusted Platform for At-Home Cooking Services</h1>
//           <p className="text-3xl text-orange-500 font-bold  mt-10">Find your perfect cook</p>

//           <button className="bg-orange-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300">
//            Download Our App
//           </button>
//         </div>
//       </div>

      
//     </div>
//   );
// };

// export default Carousel2;



// import React from "react";

// // Abhi ke liye local image. Banner ki asli file download karke
// // public/images/banner.webp me rakho aur yahan "/images/banner.webp" kar do.
// const BANNER = "/slider1.png";

// const Carousel2 = () => {
//   return (
//     <div className="relative w-full min-h-screen">
//       <div
//         className="relative w-full min-h-screen flex items-center text-white bg-cover bg-center"
//         style={{ backgroundImage: `url("${BANNER}")` }}
//       >
//         {/* Dark overlay, taaki text saaf padhe */}
//         <div className="absolute inset-0 bg-black/40" />

//         {/* Text Section */}
//         <div className="relative w-full md:w-1/2 p-10 md:p-16 ml-4">
//           <h1 className="text-3xl md:text-5xl font-bold mt-3">
//             Most Trusted Platform for At-Home Cooking Services
//           </h1>
//           <p className="text-2xl md:text-3xl text-orange-500 font-bold mt-10">
//             Find your perfect cook
//           </p>

//           <button className="bg-orange-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300">
//             Download Our App
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel2;




// import React from "react";

// // Local image from public folder
// // const BANNER = "/slider1.png";
// // const BANNER = "/banner.webp";
// // const BANNER = "/banner.webp";
// const BANNER = "https://storage.googleapis.com/chefkart-strapi-media/Website_Homepage_banner_01_9ec160c34d.webp";

// const Carousel2 = () => {
//   return (
//     <div className="relative w-full min-h-screen">
//       <div
//         className="relative w-full min-h-screen flex items-center text-white bg-cover bg-center"
//         style={{ backgroundImage: `url("${BANNER}")` }}
//       >
//         {/* Dark overlay, taaki text saaf padhe */}
//         <div className="absolute inset-0 bg-black/40" />

//         {/* Text Section */}
//         <div className="relative w-full md:w-1/2 p-10 md:p-16 ml-4">
//           <h1 className="text-3xl md:text-5xl font-bold mt-3">
//             Most Trusted Platform for At-Home Cooking Services
//           </h1>

//           <p className="text-2xl md:text-3xl text-orange-500 font-bold mt-10">
//             Find your perfect cook
//           </p>

//           <button className="bg-orange-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300">
//             Download Our App
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel2;




// import React from "react";

// const BANNER =
//   "https://storage.googleapis.com/chefkart-strapi-media/Website_Homepage_banner_01_9ec160c34d.webp";

// const Carousel2 = () => {
//   return (
//     <div className="relative w-full">
//       <div
//         className="relative w-full min-h-[600px] md:min-h-[780px] flex items-center text-white bg-cover bg-center"
//         style={{ backgroundImage: `url("${BANNER}")`, backgroundColor: "#3f2017" }}
//       >
//         <div className="absolute inset-0 bg-black/40 md:bg-transparent" />

//         <div className="relative z-10 w-full md:w-1/2 p-10 md:p-16 ml-0 md:ml-8">
//           <span className="inline-block bg-purple-900/60 rounded-full px-4 py-2 text-sm md:text-base font-semibold">
//             No more missing Ghar Ka Khana!
//           </span>

//           {/* <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-6">
//             Professional home-chefs cook fresh meals in your kitchen
//           </h1> */}

//           <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-6">
//             Professional home-chefs cook fresh meals in your kitchen
//           </h1>

//           <p className="text-xl md:text-2xl text-orange-400 font-bold mt-6">
//             Verified cooks from ₹499 · Party chefs from ₹1,999
//           </p>

//           <button className="bg-orange-500 text-white font-bold text-lg md:text-2xl px-8 py-4 rounded-lg mt-8 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300">
//             Download App
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel2;



import React, { useState, useEffect } from "react";

const BANNER =
  "https://storage.googleapis.com/chefkart-strapi-media/Website_Homepage_banner_01_9ec160c34d.webp";

// QR me jo link khulna chahiye, wo yahan daalo
const APP_URL = "https://www.thechefkart.com";
const QR_SRC = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
  APP_URL
)}`;

const Carousel2 = () => {
  const [showQR, setShowQR] = useState(false);

  // Esc se band ho + background scroll lock
  useEffect(() => {
    if (!showQR) return;
    const onKey = (e) => e.key === "Escape" && setShowQR(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [showQR]);

  return (
    <div className="relative w-full">
      <div
        className="relative w-full min-h-[600px] md:min-h-[780px] flex items-center text-white bg-cover bg-center"
        style={{ backgroundImage: `url("${BANNER}")`, backgroundColor: "#3f2017" }}
      >
        <div className="absolute inset-0 bg-black/40 md:bg-transparent" />

        <div className="relative z-10 w-full md:w-1/2 p-10 md:p-16 ml-0 md:ml-8">
          <span className="inline-block bg-purple-900/60 rounded-full px-4 py-2 text-sm md:text-base font-semibold">
            No more missing Ghar Ka Khana!
          </span>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-6">
            Professional home-chefs cook fresh meals in your kitchen
          </h1>

          <p className="text-xl md:text-2xl text-orange-400 font-bold mt-6">
            Verified cooks from ₹499 · Party chefs from ₹1,999
          </p>

          <button
            onClick={() => setShowQR(true)}
            className="bg-orange-500 text-white font-bold text-lg md:text-2xl px-8 py-4 rounded-lg mt-8 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            Download App
          </button>
        </div>
      </div>

      {/* ===== QR Modal ===== */}
      {showQR && (
        <div
          className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center px-4"
          onClick={() => setShowQR(false)}
        >
          <div
            className="relative bg-white w-full max-w-[576px] rounded-2xl px-8 py-14 flex flex-col items-center text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowQR(false)}
              aria-label="Close"
              className="absolute top-5 right-6 text-3xl text-gray-500 hover:text-black cursor-pointer bg-transparent border-0"
            >
              ✕
            </button>

            <img
              src={QR_SRC}
              alt="Scan to download ChefKart app"
              className="w-64 h-64 object-contain"
            />

            <h2 className="text-3xl font-bold text-gray-900 mt-8">
              Download App
            </h2>
            <p className="text-xl text-gray-600 mt-3 max-w-xs">
              Scan the QR Code for a seamless experience
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Carousel2;