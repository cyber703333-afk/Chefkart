import React from "react";
import { Link } from "react-router-dom";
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
            </div>
          </div>

          {/* Book Now button: click karne pe /one-time-cook page khulega */}
          <div className="flex justify-center mt-12">
            <Link
              to="/one-time-cook"
              className="inline-flex items-center justify-center bg-white text-orange-500 text-md font-bold w-32 h-12 rounded-lg border-2 border-orange-400 hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;






//import React from "react";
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
                
//                 <FaArrowRight className="absolute top-1/2  left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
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
//                 <FaArrowRight className="absolute top-1/2 left-64   ml-11 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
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
//                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Register_on_app_4372ed1276.svg"
//                 />
                
//                 <FaArrowRight className="absolute top-1/2  left-72 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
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
//                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/select_your_service_7ba59dddd5.svg"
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
//                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/make_payment_50309d2915.svg"
//                 />
//                 <FaArrowRight className="absolute top-1/2 left-64   ml-11 transform -translate-y-1/2 text-orange-500 w-8 h-8" />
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
//                   src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/Get_a_cook_b0e201f46a.svg"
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






// import React from "react";
// import { FaArrowRight } from "react-icons/fa";

// const steps = [
//   {
//     alt: "Register",
//     img: "/Register_on_app_4372ed1276.svg",
//     title: "Register on app",
//     desc: "Download the ChefKart App and register yourself.",
//   },
//   {
//     alt: "Select Service",
//     img: "/select_your_service_7ba59dddd5.svg",
//     title: "Select Chefit - Cook for One Meal",
//     desc: "Choose Chefit from the ‘Our Services’ section on homepage",
//   },
//   {
//     alt: "Payment",
//     img: "/make_payment_50309d2915.svg",
//     title: "Fill requirements & pay",
//     desc: "Share your preferences and complete the payment.",
//   },
//   {
//     alt: "Get a Cook",
//     img: "/Get_a_cook_b0e201f46a.svg",
//     title: "Get a cook",
//     desc: "Get a trained & trusted cook at your doorstep within 60 minutes.",
//   },
// ];

// const Work = () => {
//   return (
//     <div>
//       <section className="text-gray-600 body-font">
//         <h1 className="text-5xl mt-16 text-black text-center">
//           <span className="text-black font-bold">How it </span>works?
//         </h1>

//         <div className="container px-5 py-24 mx-auto">
//           <div className="flex flex-wrap -m-4">
//             {steps.map((step, i) => (
//               <div
//                 key={step.alt}
//                 className="p-4 lg:w-1/4 md:w-1/2 w-full relative"
//               >
//                 <div className="h-full flex flex-col items-center text-center relative">
//                   <img
//                     alt={step.alt}
//                     className="flex-shrink-0 rounded-lg w-full h-72 object-contain object-center mb-4"
//                     src={step.img}
//                   />

//                   {i !== steps.length - 1 && (
//                     <FaArrowRight className="hidden lg:block absolute top-36 -right-7 -translate-y-1/2 text-orange-500 w-8 h-8" />
//                   )}

//                   <div className="w-full">
//                     <h2 className="title-font font-medium text-lg text-gray-900">
//                       {step.title}
//                     </h2>
//                     <p className="mb-4">{step.desc}</p>
//                   </div>

//                   {i === steps.length - 1 && (
//                     <button className="bg-white text-orange-500 text-md font-bold w-32 rounded-lg border-2 border-orange-400 h-12">
//                       Book Now
//                     </button>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Work;