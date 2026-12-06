// import React from "react";

// const Hero = () => {
//   return (
//     <section className="text-gray-600 body-font ">
//       <div className="container mx-auto flex px-5  mt-20 py-24 md:flex-row flex-col items-center">
//         {/* Left Content */}
//         <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
//           <h1 className="title-font text-6xl mb-4 font-bold text-gray-900">
//           How to find the best cook for your home
            
//           </h1>
//           <p className="mb-8 leading-relaxed text-black text-2xl">
//           Finding a cook for home can be challenging, especially if you’re staying away from your hometown
//           </p>
//           <div className="flex justify-center">
//             <button className="inline-flex text-white bg-black border-0 py-2 px-6 font-bold  text-2xl  rounded-lg">
//               Read More
//             </button>
         
//           </div>
//         </div>

//         {/* Right Video */}
//         <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
//           <video
//             className="object-cover object-center rounded"
//             src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/website_cook_loop_4e9912d5f5.mp4"
//             controls
//             autoPlay
//             loop
//             muted
//           ></video>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;



// import React from "react";

// // Video mile to Frontend/public/cook_loop.mp4 rakho aur neeche <img> ki jagah
// // <video src="/cook_loop.mp4" controls autoPlay loop muted playsInline /> laga do.
// const IMG = "/image.png";

// const Hero = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container mx-auto flex px-5 mt-20 py-24 md:flex-row flex-col items-center">
//         {/* Left Content */}
//         <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
//           <h1 className="title-font text-4xl md:text-6xl mb-4 font-bold text-gray-900">
//             How to find the best cook for your home
//           </h1>
//           <p className="mb-8 leading-relaxed text-black text-xl md:text-2xl">
//             Finding a cook for home can be challenging, especially if you’re
//             staying away from your hometown
//           </p>
//           <div className="flex justify-center">
//             <button className="inline-flex text-white bg-black border-0 py-2 px-6 font-bold text-2xl rounded-lg">
//               Read More
//             </button>
//           </div>
//         </div>

//         {/* Right Image */}
//         <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
//           <img
//             className="object-cover object-center rounded"
//             src={IMG}
//             alt="Find the best cook for your home"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;




// import React from "react";

// const POSTER = "/image.png";
// const VIDEO = "/videos/best-cook-for-home.mp4";

// const Hero = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container mx-auto flex px-5 mt-20 py-24 md:flex-row flex-col items-center">
//         {/* Left Content */}
//         <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
//           <span className="mb-4 inline-block bg-green-700 text-white text-base font-semibold px-3 py-1 rounded-full">
//             Blog
//           </span>
//           <h1 className="title-font text-4xl md:text-6xl mb-4 font-bold text-gray-900">
//             How to find the best cook for your home
//           </h1>
//           <p className="mb-8 leading-relaxed text-black text-xl md:text-2xl">
//             Finding a cook for home can be challenging, especially if you’re
//             staying away from your hometown
//           </p>
//           <div className="flex justify-center">
//             <button className="inline-flex text-white bg-black border-0 py-2 px-6 font-bold text-2xl rounded-lg">
//               Read More
//             </button>
//           </div>
//         </div>

//         {/* Right Video */}
//         <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
//           <video
//             className="w-full object-cover object-center rounded-3xl"
//             src={VIDEO}
//             poster={POSTER}
//             controls
//             autoPlay
//             loop
//             muted
//             playsInline
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;



import React, { useState } from "react";

// const POSTER = "/image.png";
const POSTER = "/best-cook-poster.jpg";
// const VIDEO = "/videos/best-cook-for-home.mp4";
const VIDEO = "/best-cook-for-home.mp4";

const Hero = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="text-gray-600 body-font">
      <div className="container mx-auto flex px-5 mt-20 py-24 md:flex-row flex-col items-center">
        {/* Left Content */}
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          <span className="mb-4 inline-block bg-green-700 text-white text-base font-semibold px-3 py-1 rounded-full">
            Blog
          </span>
          <h1 className="title-font text-4xl md:text-6xl mb-4 font-bold text-gray-900">
            How to find the best cook for your home
          </h1>
          <p className="mb-8 leading-relaxed text-black text-xl md:text-2xl">
            Finding a cook for home can be challenging, especially if you’re
            staying away from your hometown
          </p>
          <div className="flex justify-center">
            <button className="inline-flex text-white bg-black border-0 py-2 px-6 font-bold text-2xl rounded-lg">
              Read More
            </button>
          </div>
        </div>

        {/* Right: Image + Play button, click par video */}
        <div className="lg:max-w-xl lg:w-full md:w-1/2 w-5/6">
          <div className="relative w-full aspect-[16/15] rounded-3xl overflow-hidden shadow-lg bg-gray-200">
            {playing ? (
              <video
                className="absolute inset-0 w-full h-full object-cover"
                src={VIDEO}
                poster={POSTER}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <>
                <img
                  src={POSTER}
                  alt="Find the best cook for your home"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <button
                  onClick={() => setPlaying(true)}
                  aria-label="Play video"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md transition"
                >
                  <svg viewBox="0 0 24 24" className="w-9 h-9 ml-1 text-orange-500" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;