// import React from 'react';

// const Hear = () => {
//   return (
//     <div className="flex justify-center items-center  ">
//       <section className="text-gray-600 body-font">
//       <h1 className='text-center text-5xl font-bold text-black mt-10'>Let's hear it from our Customer</h1>
//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center">
//           {/* Text and Stats Section */}
//           <div className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
//             <div className="w-full sm:p-4 px-4 mb-6">
//               <h1 className="title-font  leading-normal text-4xl mb-2 text-gray-800">
//               "<br/>
//               "जहाँ आपको इज़्ज़त नहीं मिले, ChefKart उस घर में आपको कभी नहीं भेजेगी।"
//               </h1>
//              <p className='mt-5 text-orange-500 font-bold'>अजनहर बीबी </p>
//             </div>
          
//           </div>

//           {/* Video Section */}
//           <div className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0">
//             <video
//               className="object-cover object-center  w-full h-full"
//               controls
//               width="700px"
//               src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/cook_vid_low_quality_8_mb_c474611303.mp4"
//             >
//               Your browser does not support the video tag.
//             </video>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Hear;




// import React from "react";

// const Hear = () => {
//   return (
//     <div className="flex justify-center items-center">
//       <section className="text-gray-600 body-font w-full">
//         <h1 className="text-center text-5xl font-bold text-black mt-10">
//           Let's hear it from our Customer
//         </h1>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center">
          
//           {/* Text and Stats Section */}
//           <div className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
//             <div className="w-full sm:p-4 px-4 mb-6">
//               <h1 className="title-font leading-normal text-4xl mb-2 text-gray-800">
//                 "
//                 <br />
//                 "जहाँ आपको इज़्ज़त नहीं मिले, ChefKart उस घर में आपको कभी नहीं भेजेगी।"
//               </h1>

//               <p className="mt-5 text-orange-500 font-bold">
//                 अजनहर बीबी
//               </p>
//             </div>
//           </div>

//           {/* Video Section */}
//           <div className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0">
//             <video
//               className="object-cover object-center w-full h-full"
//               controls
//               width="700"
//               src="/cook_vid_low_quality_8_mb_c474611303.mp4"
//             >
//               Your browser does not support the video tag.
//             </video>
//           </div>

//         </div>
//       </section>
//     </div>
//   );
// };

// export default Hear;




// import React from "react";

// const Hear = () => {
//   return (
//     <div className="flex justify-center items-center">
//       <section className="text-gray-600 body-font w-full">
//         <h1 className="text-center text-5xl font-bold text-black mt-10">
//           Let's hear it from our Customer
//         </h1>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center">
//           {/* Text Section */}
//           <div className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
//             <div className="w-full sm:p-4 px-4 mb-6">
//               <h1 className="title-font leading-normal text-4xl mb-2 text-gray-800">
//                 "<br />
//                 "जहाँ आपको इज़्ज़त नहीं मिले, ChefKart उस घर में आपको कभी नहीं भेजेगी।"
//               </h1>
//               <p className="mt-5 text-orange-500 font-bold">अजनहर बीबी</p>
//             </div>
//           </div>

//           {/* Video Section */}
//           <div className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0">
//             <video
//               src="/rishi-testimonial.mp4"
//               controls
//               preload="metadata"
//               className="block w-full h-auto rounded-lg"
//               style={{ minHeight: "250px" }}
//             >
//             Your browser does not support the video tag.
//             </video>

//           </div>


    
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Hear;




import React from "react";

const Hear = () => {
  return (
    <div className="flex justify-center items-center">
      <section className="text-gray-600 body-font w-full">
        <h1 className="text-center text-5xl font-bold text-black mt-10">
          Let's hear it from our Customer
        </h1>

        <div className="container px-5 py-24 mx-auto flex flex-wrap items-center">
          {/* Text Section */}
          <div className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
            <div className="w-full sm:p-4 px-4 mb-6">
              <h1 className="title-font leading-normal text-4xl mb-2 text-gray-800">
                "<br />
                "जहाँ आपको इज़्ज़त नहीं मिले, ChefKart उस घर में आपको कभी नहीं भेजेगी।"
              </h1>

              <p className="mt-5 text-orange-500 font-bold">
                अजनहर बीबी
              </p>
            </div>
          </div>

          {/* Video Section */}
          <div className="lg:w-1/2 sm:w-1/3 w-full mt-6 sm:mt-0">
            <video
              // key="/rishi-testimonial.mp4"
              // src="/rishi-testimonial.mp4"

              key="/testimonial-ajanhar.mp4"
              src="/testimonial-ajanhar.mp4"

              controls
              playsInline
              preload="auto"
              className="block w-full rounded-lg"
              style={{
                minHeight: "250px",
                backgroundColor: "#000",
              }}
              onError={(e) =>
                console.error(
                  "Video loading error:",
                  e.currentTarget.error
                )
              }
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hear;




