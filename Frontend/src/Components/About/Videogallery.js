// import React, { useState, useEffect, useRef } from "react";

// const VideoGallery = () => {
//   const videos = [
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/v4_015b8116b1.mp4", // Replace with actual video URLs
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/v3_8de4acd8d1.mp4",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/v1_1_ce597e37d8.mp4",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/v6_b86f7e540a.mp4",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/v5_068121efcb.mp4",
//   ];

//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768); // Mobile screen detection
//   const [activeIndex, setActiveIndex] = useState(0); // Track the active index on mobile
//   const videoRefs = useRef([]);

//   const handleResize = () => {
//     setIsMobile(window.innerWidth <= 768);
//   };

//   const handleVideoClick = (index) => {
//     const video = videoRefs.current[index];
//     if (video.paused) {
//       video.play();
//     } else {
//       video.pause();
//     }
//   };

//   const handlePrev = () => {
//     setActiveIndex((prevIndex) => (prevIndex === 0 ? videos.length - 1 : prevIndex - 1));
//   };

//   const handleNext = () => {
//     setActiveIndex((prevIndex) => (prevIndex === videos.length - 1 ? 0 : prevIndex + 1));
//   };

//   // Listen for screen resize events
//   useEffect(() => {
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   return (
//     <div className="py-10">
//       <h2 className="text-3xl font-bold text-center mb-8">Gallery</h2>
//       <div className="container mx-auto">
//         {/* Slider for mobile screens */}
//         {isMobile ? (
//           <div className="relative">
//             {/* Video display */}
//             <div className="relative group overflow-hidden rounded-lg shadow-lg">
//               <video
//                 ref={(el) => (videoRefs.current[activeIndex] = el)}
//                 src={videos[activeIndex]}
//                 className="object-cover w-full"
//                 muted
//               ></video>

//               {/* Play Button Overlay */}
//               <div
//                 className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
//                 onClick={() => handleVideoClick(activeIndex)}
//               >
//                 <button className="bg-white rounded-full p-4 shadow-md">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-6 w-6 text-black"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M14.752 11.168l-6.75-3.905A1 1 0 007 8.102v7.796a1 1 0 001.502.864l6.75-3.905a1 1 0 000-1.732z"
//                     />
//                   </svg>
//                 </button>
//               </div>
//             </div>

//             {/* Navigation buttons for mobile */}
//             <div className="absolute top-1/2 left-0 transform -translate-y-1/2 p-4">
//               <button
//                 className="bg-white p-2 rounded-full shadow-md"
//                 onClick={handlePrev}
//               >
//                 &#8249; {/* Left arrow */}
//               </button>
//             </div>
//             <div className="absolute top-1/2 right-0 transform -translate-y-1/2 p-4">
//               <button
//                 className="bg-white p-2 rounded-full shadow-md"
//                 onClick={handleNext}
//               >
//                 &#8250; {/* Right arrow */}
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Grid for larger screens
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//             {videos.map((videoSrc, index) => (
//               <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
//                 {/* Video */}
//                 <video
//                   ref={(el) => (videoRefs.current[index] = el)}
//                   src={videoSrc}
//                   className="object-cover w-full"
//                   muted
//                 ></video>
//                 {/* Play Button Overlay */}
//                 <div
//                   className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
//                   onClick={() => handleVideoClick(index)}
//                 >
//                   <button className="bg-white rounded-full p-4 shadow-md">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-6 w-6 text-black"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                       strokeWidth={2}
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M14.752 11.168l-6.75-3.905A1 1 0 007 8.102v7.796a1 1 0 001.502.864l6.75-3.905a1 1 0 000-1.732z"
//                       />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default VideoGallery;



// import React, { useState, useEffect, useRef } from "react";

// // Apni mp4 files Frontend/public/videos/ me rakho: v1.mp4 ... v5.mp4
// // Jitni videos hain utni hi entries rakho. Khali list ho to section chhup jayega.
// // const videos = [
// //   "/videos/v1.mp4",
// //   "/videos/v2.mp4",
// //   "/videos/v3.mp4",
// //   "/videos/v4.mp4",
// //   "/videos/v5.mp4",
// // ];


// const videos = [
//   "/v1.mp4",
//   "/v2.mp4",
//   "/v3.mp4",
//   "/v4.mp4",
//   "/v5.mp4",
// ];
// const PlayIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-6 w-6 text-black"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//     strokeWidth={2}
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       d="M14.752 11.168l-6.75-3.905A1 1 0 007 8.102v7.796a1 1 0 001.502.864l6.75-3.905a1 1 0 000-1.732z"
//     />
//   </svg>
// );

// const VideoGallery = () => {
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const videoRefs = useRef([]);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 768);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handleVideoClick = (index) => {
//     const video = videoRefs.current[index];
//     if (!video) return;
//     if (video.paused) {
//       // Source load na ho to error console me nahi aayega
//       video.play().catch(() => {});
//     } else {
//       video.pause();
//     }
//   };

//   const handlePrev = () =>
//     setActiveIndex((i) => (i === 0 ? videos.length - 1 : i - 1));
//   const handleNext = () =>
//     setActiveIndex((i) => (i === videos.length - 1 ? 0 : i + 1));

//   if (videos.length === 0) return null;

//   const VideoCard = ({ src, index }) => (
//     <div className="relative group overflow-hidden rounded-lg shadow-lg">
//       <video
//         ref={(el) => (videoRefs.current[index] = el)}
//         src={src}
//         className="object-cover w-full"
//         muted
//         playsInline
//         preload="metadata"
//       ></video>
//       <div
//         className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
//         onClick={() => handleVideoClick(index)}
//       >
//         <button className="bg-white rounded-full p-4 shadow-md">
//           <PlayIcon />
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="py-10">
//       <h2 className="text-3xl font-bold text-center mb-8">Gallery</h2>
//       <div className="container mx-auto">
//         {isMobile ? (
//           <div className="relative">
//             <VideoCard
//               key={activeIndex}
//               src={videos[activeIndex]}
//               index={activeIndex}
//             />
//             <div className="absolute top-1/2 left-0 transform -translate-y-1/2 p-4">
//               <button
//                 className="bg-white p-2 rounded-full shadow-md"
//                 onClick={handlePrev}
//               >
//                 &#8249;
//               </button>
//             </div>
//             <div className="absolute top-1/2 right-0 transform -translate-y-1/2 p-4">
//               <button
//                 className="bg-white p-2 rounded-full shadow-md"
//                 onClick={handleNext}
//               >
//                 &#8250;
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//             {videos.map((src, index) => (
//               <VideoCard key={index} src={src} index={index} />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default VideoGallery;




// import React, { useState, useEffect, useRef } from "react";

// const videos = [
//   "/v1.mp4",
//   "/v2.mp4",
//   "/v3.mp4",
//   "/v4.mp4",
//   "/v5.mp4",
// ];

// const PlayIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-7 w-7 text-black"
//     fill="currentColor"
//     viewBox="0 0 24 24"
//   >
//     <path d="M8 5v14l11-7z" />
//   </svg>
// );

// const VideoCard = ({ src, index, videoRefs, playingIndex, setPlayingIndex }) => {
//   const isPlaying = playingIndex === index;

//   const handleClick = () => {
//     const video = videoRefs.current[index];
//     if (!video) return;

//     if (video.paused) {
//       // baaki videos pause karo
//       videoRefs.current.forEach((v, i) => {
//         if (v && i !== index) v.pause();
//       });
//       video.play().catch(() => {});
//       setPlayingIndex(index);
//     } else {
//       video.pause();
//       setPlayingIndex(null);
//     }
//   };

//   return (
//     <div
//       className="relative group overflow-hidden rounded-lg shadow-lg aspect-square cursor-pointer"
//       onClick={handleClick}
//     >
//       <video
//         ref={(el) => (videoRefs.current[index] = el)}
//         src={`${src}#t=0.5`}
//         className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//         muted
//         playsInline
//         loop
//         preload="metadata"
//         onEnded={() => setPlayingIndex(null)}
//       />

//       {/* Hover par halka dark overlay */}
//       <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

//       {/* Play button: hamesha dikhe, chalte waqt chhup jaye */}
//       {!isPlaying && (
//         <div className="absolute inset-0 flex items-center justify-center">
//           <button
//             type="button"ndex={setPlayingIndex}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default VideoGallery;
//             className="bg-white/90 rounded-full p-4 shadow-md transition-transform duration-300 group-hover:scale-110"
//           >
//             <PlayIcon />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// const VideoGallery = () => {
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [playingIndex, setPlayingIndex] = useState(null);
//   const videoRefs = useRef([]);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 768);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const handlePrev = () => {
//     setPlayingIndex(null);
//     setActiveIndex((i) => (i === 0 ? videos.length - 1 : i - 1));
//   };
//   const handleNext = () => {
//     setPlayingIndex(null);
//     setActiveIndex((i) => (i === videos.length - 1 ? 0 : i + 1));
//   };

//   if (videos.length === 0) return null;

//   return (
//     <div className="py-10">
//       <h2 className="text-5xl font-bold text-center mb-12">Gallery</h2>
//       <div className="container mx-auto px-4">
//         {isMobile ? (
//           <div className="relative">
//             <VideoCard
//               key={activeIndex}
//               src={videos[activeIndex]}
//               index={activeIndex}
//               videoRefs={videoRefs}
//               playingIndex={playingIndex}
//               setPlayingIndex={setPlayingIndex}
//             />
//             <div className="absolute top-1/2 left-0 -translate-y-1/2 p-2">
//               <button className="bg-white p-2 rounded-full shadow-md" onClick={handlePrev}>
//                 &#8249;
//               </button>
//             </div>
//             <div className="absolute top-1/2 right-0 -translate-y-1/2 p-2">
//               <button className="bg-white p-2 rounded-full shadow-md" onClick={handleNext}>
//                 &#8250;
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
//             {videos.map((src, index) => (
//               <VideoCard
//                 key={index}
//                 src={src}
//                 index={index}
//                 videoRefs={videoRefs}
//                 playingIndex={playingIndex}
//                 setPlayingI





import React, { useState, useEffect, useRef } from "react";

const videos = [
  "/v1.mp4",
  "/v2.mp4",
  "/v3.mp4",
  "/v4.mp4",
  "/v5.mp4",
];

const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-7 w-7 text-black"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

const VideoCard = ({ src, index, videoRefs, playingIndex, setPlayingIndex }) => {
  const isPlaying = playingIndex === index;

  const handleClick = () => {
    const video = videoRefs.current[index];
    if (!video) return;

    if (video.paused) {
      // baaki videos pause karo
      videoRefs.current.forEach((v, i) => {
        if (v && i !== index) v.pause();
      });
      video.play().catch(() => {});
      setPlayingIndex(index);
    } else {
      video.pause();
      setPlayingIndex(null);
    }
  };

  return (
    <div
      className="relative group overflow-hidden rounded-lg shadow-lg aspect-square cursor-pointer"
      onClick={handleClick}
    >
      <video
        ref={(el) => (videoRefs.current[index] = el)}
        src={`${src}#t=0.5`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        muted
        playsInline
        loop
        preload="metadata"
        onEnded={() => setPlayingIndex(null)}
      />

      {/* Hover par halka dark overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

      {/* Play button: hamesha dikhe, chalte waqt chhup jaye */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            className="bg-white/90 rounded-full p-4 shadow-md transition-transform duration-300 group-hover:scale-110"
          >
            <PlayIcon />
          </button>
        </div>
      )}
    </div>
  );
};

const VideoGallery = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setPlayingIndex(null);
    setActiveIndex((i) => (i === 0 ? videos.length - 1 : i - 1));
  };
  const handleNext = () => {
    setPlayingIndex(null);
    setActiveIndex((i) => (i === videos.length - 1 ? 0 : i + 1));
  };

  if (videos.length === 0) return null;

  return (
    <div className="py-10">
      <h2 className="text-5xl font-bold text-center mb-12">Gallery</h2>
      <div className="container mx-auto px-4">
        {isMobile ? (
          <div className="relative">
            <VideoCard
              key={activeIndex}
              src={videos[activeIndex]}
              index={activeIndex}
              videoRefs={videoRefs}
              playingIndex={playingIndex}
              setPlayingIndex={setPlayingIndex}
            />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 p-2">
              <button className="bg-white p-2 rounded-full shadow-md" onClick={handlePrev}>
                &#8249;
              </button>
            </div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 p-2">
              <button className="bg-white p-2 rounded-full shadow-md" onClick={handleNext}>
                &#8250;
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {videos.map((src, index) => (
              <VideoCard
                key={index}
                src={src}
                index={index}
                videoRefs={videoRefs}
                playingIndex={playingIndex}
                setPlayingIndex={setPlayingIndex}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoGallery;






