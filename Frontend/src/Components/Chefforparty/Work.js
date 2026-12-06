// import React, { useState, useEffect } from "react";
// import { FaArrowRight } from "react-icons/fa";

// // 👇 YAHAN APNE APP KA LINK DAALO (QR isi link se apne aap ban jayega)
// const APP_URL = "https://play.google.com/store/apps/details?id=YOUR.APP.ID";

// // QR banane ke liye free service (koi npm install nahi)
// const qrImage = (url) =>
//   `https://api.qrserver.com/v1/create-qr-code/?size=500x500&margin=0&data=${encodeURIComponent(url)}`;

// // Use: <DownloadAppModal open={show} onClose={() => setShow(false)} />
// // Alag link ka QR chahiye to: <DownloadAppModal ... url="https://..." />
// const DownloadAppModal = ({ open, onClose, url = APP_URL }) => {
//   // Esc dabane par band + modal khula ho to page scroll band
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === "Escape" && onClose();
//     document.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [open, onClose]);

//   if (!open) return null;

//   return (
//     <div
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-[576px] bg-white rounded-2xl shadow-2xl px-8 pt-24 pb-20 text-center"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Close (X) */}
//         <button
//           onClick={onClose}
//           aria-label="Close"
//           className="absolute top-6 right-6 text-gray-400 hover:text-gray-700"
//         >
//           <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//             <line x1="5" y1="5" x2="19" y2="19" />
//             <line x1="19" y1="5" x2="5" y2="19" />
//           </svg>
//         </button>

//         <img
//           src={qrImage(url)}
//           alt="Download app QR code"
//           className="mx-auto w-[250px] h-[250px] object-contain"
//         />

//         <h2 className="mt-10 text-4xl font-bold text-gray-900">Download App</h2>
//         <p className="mt-4 text-[28px] leading-snug text-gray-600 font-light">
//           Scan the QR Code for a seamless experience
//         </p>
//       </div>
//     </div>
//   );
// };



// const Work = () => {
//   const [showQR, setShowQR] = useState(false); // 👈 QR popup khula hai ya nahi

//   return (
//     <div>
//       <section className="text-gray-600 body-font">
//         <h1 className="text-5xl mt-16 text-black text-center">
//           <span className="text-black font-bold">How it </span>works?
//         </h1>

//         <div className="container px-5 py-24 mx-auto">
//           <div className="flex flex-wrap -m-4">

//             {/* Step 1 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Register"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/Register_on_app_4372ed1276.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Register on app
//                   </h2>
//                   <p className="mb-4">
//                     Download the ChefKart App and register yourself.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Step 2 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Select Service"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/select_your_service_7ba59dddd5.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Select Chefit - Cook for One Meal
//                   </h2>
//                   <p className="mb-4">
//                     Choose Chefit from the ‘Our Services’ section on homepage
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Step 3 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Payment"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/make_payment_50309d2915.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 left-64 ml-11 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Fill requirements & pay
//                   </h2>
//                   <p className="mb-4">
//                     Share your preferences and complete the payment.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Step 4 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Get a Cook"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/Get_a_cook_b0e201f46a.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Get a cook
//                   </h2>
//                   <p className="mb-4">
//                     Get a trained & trusted cook at your doorstep within 60
//                     minutes.
//                   </p>
//                 </div>
//               </div>
//             </div>

//           </div>

//           {/* Book Now: saare steps ke neeche, beech me (original jaisa) */}
//           <div className="flex justify-center mt-6">
//             <button
//               type="button"
//               onClick={() => setShowQR(true)} // 👈 click par QR popup
//               className="bg-white text-orange-500 text-md font-bold w-32 rounded-lg border-2 border-orange-400 h-12 hover:bg-orange-50 cursor-pointer"
//             >
//               Book Now
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* QR popup: "Download App - Scan the QR Code for a seamless experience" */}
//       <DownloadAppModal open={showQR} onClose={() => setShowQR(false)} />
//     </div>
//   );
// };

// export default Work;





import React from "react";
import { FaArrowRight } from "react-icons/fa";

const Work = () => {
  return (
    <div>
      <section className="text-gray-600 body-font">
        <h1 className="text-5xl mt-16 text-black text-center">
          <span className="text-black font-bold">How it </span>works?
        </h1>

        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-wrap -m-4">

            {/* Step 1 */}
            <div className="p-4 lg:w-1/4 md:w-1/2 relative">
              <div className="h-full flex flex-col items-center text-center relative">
                <img
                  alt="Register"
                  className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
                  src="/Register_on_app_4372ed1276.svg"
                />

                <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

                <div className="w-full">
                  <h2 className="title-font font-medium text-lg text-gray-900">
                    Register on app
                  </h2>
                  <p className="mb-4">
                    Download the ChefKart App and register yourself.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 lg:w-1/4 md:w-1/2 relative">
              <div className="h-full flex flex-col items-center text-center relative">
                <img
                  alt="Select Service"
                  className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
                  src="/select_your_service_7ba59dddd5.svg"
                />

                <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

                <div className="w-full">
                  <h2 className="title-font font-medium text-lg text-gray-900">
                    Select Chefit - Cook for One Meal
                  </h2>
                  <p className="mb-4">
                    Choose Chefit from the ‘Our Services’ section on homepage
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 lg:w-1/4 md:w-1/2 relative">
              <div className="h-full flex flex-col items-center text-center relative">
                <img
                  alt="Payment"
                  className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
                  src="/make_payment_50309d2915.svg"
                />

                <FaArrowRight className="absolute top-1/2 left-64 ml-11 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

                <div className="w-full">
                  <h2 className="title-font font-medium text-lg text-gray-900">
                    Fill requirements & pay
                  </h2>
                  <p className="mb-4">
                    Share your preferences and complete the payment.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-4 lg:w-1/4 md:w-1/2 relative">
              <div className="h-full flex flex-col items-center text-center relative">
                <img
                  alt="Get a Cook"
                  className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
                  src="/Get_a_cook_b0e201f46a.svg"
                />

                <FaArrowRight className="absolute top-1/2 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

                <div className="w-full">
                  <h2 className="title-font font-medium text-lg text-gray-900">
                    Get a cook
                  </h2>
                  <p className="mb-4">
                    Get a trained & trusted cook at your doorstep within 60
                    minutes.
                  </p>
                </div>
              </div>

              <button className="bg-white text-orange-500 text-md font-bold w-32 rounded-lg border-2 border-orange-400 h-12">
                Book Now
              </button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;
























// // import React from "react";
// // import { FaArrowRight } from "react-icons/fa";
// // const Work = () => {
// //   return (
// //     <div>
// //       <section className="text-gray-600 body-font">
// //         <h1 className="text-5xl mt-16 text-black text-center">
// //           <span className="text-black font-bold">How it </span>works?
// //         </h1>
// //         <div className="container px-5 py-24 mx-auto">
// //           <div className="flex flex-wrap -m-4">
// //             {/* Step 1 */}
// //             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
// //               <div className="h-full flex flex-col items-center text-center relative">
// //                 <img
// //                   alt="Register"
// //                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
// //                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Register_on_app_4372ed1276.svg"
// //                 />
// //                 <FaArrowRight className="absolute top-1/2  left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
// //                 <div className="w-full">
// //                   <h2 className="title-font font-medium text-lg text-gray-900">
// //                     Register on app
// //                   </h2>
// //                   <p className="mb-4">
// //                     Download the ChefKart App and register yourself.
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Step 2 */}
// //             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
// //               <div className="h-full flex flex-col items-center text-center relative">
// //                 <img
// //                   alt="Select Service"
// //                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
// //                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/select_your_service_7ba59dddd5.svg"
// //                 />
// //                 <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
// //                 <div className="w-full">
// //                   <h2 className="title-font font-medium text-lg text-gray-900">
// //                     Select Chefit - Cook for One Meal
// //                   </h2>
// //                   <p className="mb-4">
// //                     Choose Chefit from the ‘Our Services’ section on homepage
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Step 3 */}
// //             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
// //               <div className="h-full flex flex-col items-center text-center relative">
// //                 <img
// //                   alt="Payment"
// //                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
// //                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/make_payment_50309d2915.svg"
// //                 />
// //                 <FaArrowRight className="absolute top-1/2 left-64   ml-11 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
// //                 <div className="w-full">
// //                   <h2 className="title-font font-medium text-lg text-gray-900">
// //                     Fill requirements & pay
// //                   </h2>
// //                   <p className="mb-4">
// //                     Share your preferences and complete the payment.
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Step 4 */}
// //             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
// //               <div className="h-full flex flex-col items-center text-center relative">
// //                 <img
// //                   alt="Get a Cook"
// //                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
// //                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Get_a_cook_b0e201f46a.svg"
// //                 />
// //                 <FaArrowRight className="absolute top-1/2 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
// //                 <div className="w-full">
// //                   <h2 className="title-font font-medium text-lg text-gray-900">
// //                     Get a cook
// //                   </h2>
// //                   <p className="mb-4">
// //                     Get a trained & trusted cook at your doorstep within 60
// //                     minutes.
// //                   </p>
// //                 </div>
// //               </div>
// //               <button className="bg-white text-orange-500 text-md font-bold w-32 rounded-lg border-2 border-orange-400 h-12">
// //                 Book Now
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default Work;



// import React from "react";
// import { FaArrowRight } from "react-icons/fa";

// const Work = () => {
//   return (
//     <div>
//       <section className="text-gray-600 body-font">
//         <h1 className="text-5xl mt-16 text-black text-center">
//           <span className="text-black font-bold">How it </span>works?
//         </h1>

//         <div className="container px-5 py-24 mx-auto">
//           <div className="flex flex-wrap -m-4">

//             {/* Step 1 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Register"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/Register_on_app_4372ed1276.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Register on app
//                   </h2>

//                   <p className="mb-4">
//                     Download the ChefKart App and register yourself.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Step 2 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Select Service"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/select_your_service_7ba59dddd5.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Select Chefit - Cook for One Meal
//                   </h2>

//                   <p className="mb-4">
//                     Choose Chefit from the ‘Our Services’ section on homepage
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Step 3 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Payment"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/make_payment_50309d2915.svg"
//                 />

//                 <FaArrowRight className="absolute top-1/2 left-64 ml-11 transform -translate-y-1/2 text-orange-500 w-8 h-8" />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Fill requirements & pay
//                   </h2>

//                   <p className="mb-4">
//                     Share your preferences and complete the payment.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Step 4 */}
//             <div className="p-4 lg:w-1/4 md:w-1/2 relative">
//               <div className="h-full flex flex-col items-center text-center relative">
//                 <img
//                   alt="Get a Cook"
//                   className="flex-shrink-0 rounded-lg w-full h-72 object-cover object-center mb-4"
//                   src="/Get_a_cook_b0e201f46a.svg"
//                 />

//                 <div className="w-full">
//                   <h2 className="title-font font-medium text-lg text-gray-900">
//                     Get a cook
//                   </h2>

//                   <p className="mb-4">
//                     Get a trained & trusted cook at your doorstep within 60
//                     minutes.
//                   </p>
//                 </div>
//               </div>

//               <button className="bg-white text-orange-500 text-md font-bold w-32 rounded-lg border-2 border-orange-400 h-12">
//                 Book Now
//               </button>
//             </div>

//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Work;



