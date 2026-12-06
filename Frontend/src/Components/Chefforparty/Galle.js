// import React, { useState } from "react";
// import Slider from "react-slick";

// const GalleryWithState = () => {
//   // State to manage the zoomed image
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);

//   const images = [
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_25_6ed7e4df8e.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_24_9f0f37936a.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_22_6032e4cfba.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_10_5ddf0b07ef.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_09_40fd87e1bd.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_21_c77b00e93e.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_20_fb2b9b8032.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_18_db483bd088.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_17_c2beda679c.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_16_1c53d90992.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_15_0e982c7e24.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_14_2f200a48bb.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_13_1635e91993.png",
//     "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/rezize_3by2_12_bf6aa54e87.png",
//   ];

//   const settings = {
//     slidesToShow: 3, // Show 3 images at once
//     slidesToScroll: 1, // Scroll one image at a time
//     draggable: true, // Enable mouse dragging
//     centerMode: true, // Centers the active image
//     focusOnSelect: true, // Makes image clickable to zoom
//     responsive: [
//       {
//         breakpoint: 1024, // Tablet
//         settings: {
//           slidesToShow: 2, // Show 2 images at once
//         },
//       },
//       {
//         breakpoint: 768, // Mobile
//         settings: {
//           slidesToShow: 1, // Show 1 image at a time
//         },
//       },
//     ],
//   };

//   // Handle Zoom
//   const handleZoom = (index) => {
//     setZoomedIndex(index);
//     setIsZoomed(true);
//   };

//   // Handle Zoom Navigation
//   const handleNextZoom = () => {
//     setZoomedIndex((prev) => (prev + 1) % images.length);
//   };

//   const handlePrevZoom = () => {
//     setZoomedIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   return (
//     <div className="bg-[#f1f1f1] py-12">
//       <div className="container mx-auto max-w-7xl px-5">
//         <h1 className="text-3xl font-bold mb-8 text-center"> Gallery</h1>

//         {/* Image Slider */}
//         <Slider {...settings}>
//           {images.map((image, index) => (
//             <div
//               key={index}
//               className="px-8" // Add padding to create spacing between slides
//             >
//               <img
//                 src={image}
//                 alt={`Slide ${index}`}
//                 className="w-full h-64 rounded-md object-cover cursor-pointer"
//                 onClick={() => handleZoom(index)}
//               />
//             </div>
//           ))}
//         </Slider>

//         {/* Zoomed Image Modal */}
//         {isZoomed && (
//           <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
//             {/* Close Button */}
//             <button
//               className="absolute top-5 right-5 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={() => setIsZoomed(false)}
//             >
//               Close
//             </button>

//             {/* Previous Button */}
//             <button
//               className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handlePrevZoom}
//             >
//               Prev
//             </button>

//             {/* Zoomed Image */}
//             <div className="relative w-full sm:w-2/3 lg:w-1/2 max-h-1/2 flex justify-center items-center">
//               <img
//                 src={images[zoomedIndex]}
//                 width="500px"
//                 alt={`Zoomed ${zoomedIndex}`}
//                 className="w-full h-auto rounded-lg"
//               />
//             </div>

//             {/* Next Button */}
//             <button
//               className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handleNextZoom}
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GalleryWithState;



// import React, { useState } from "react";
// import Slider from "react-slick";

// const GalleryWithState = () => {
//   // State to manage the zoomed image
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);

//   // Images from public folder
//   // const images = [
//   //   "/rezize_3by2_25_6ed7e4df8e.png",
//   //   "/rezize_3by2_24_9f0f37936a.png",
//   //   "/rezize_3by2_22_6032e4cfba.png",
//   //   "/rezize_3by2_10_5ddf0b07ef.png",
//   //   "/rezize_3by2_09_40fd87e1bd.png",
//   //   "/rezize_3by2_21_c77b00e93e.png",
//   //   "/rezize_3by2_20_fb2b9b8032.png",
//   //   "/rezize_3by2_18_db483bd088.png",
//   //   "/rezize_3by2_17_c2beda679c.png",
//   //   "/rezize_3by2_16_1c53d90992.png",
//   //   "/rezize_3by2_15_0e982c7e24.png",
//   //   "/rezize_3by2_14_2f200a48bb.png",
//   //   "/rezize_3by2_13_1635e91993.png",
//   //   "/rezize_3by2_12_bf6aa54e87.png",
//   // ];

   
// const images = [
//   "/gallery1.jpg",
//   "/gallery2.jpg",
//   "/gallery3.jpg",
//   "/gallery4.jpg",
//   "/gallery5.jpg",
//   "/gallery6.jpg",
//   "/gallery7.jpg",
//   "/gallery8.jpg",
//   "/gallery9.jpg",
//   "/gallery10.jpg",
//   "/gallery11.jpg",
//   "/gallery12.jpg",
//   "/gallery13.jpg",
//   "/gallery14.jpg",
// ];


//   const settings = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     draggable: true,
//     centerMode: true,
//     focusOnSelect: true,

//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//     ],
//   };

//   // Open zoom modal
//   const handleZoom = (index) => {
//     setZoomedIndex(index);
//     setIsZoomed(true);
//   };

//   // Next image
//   const handleNextZoom = () => {
//     setZoomedIndex((prev) => (prev + 1) % images.length);
//   };

//   // Previous image
//   const handlePrevZoom = () => {
//     setZoomedIndex(
//       (prev) => (prev - 1 + images.length) % images.length
//     );
//   };

//   return (
//     <div className="bg-[#f1f1f1] py-12">
//       <div className="container mx-auto max-w-7xl px-5">

//         {/* Heading */}
//         <h1 className="text-3xl font-bold mb-8 text-center">
//           Gallery
//         </h1>

//         {/* Image Slider */}
//         <Slider {...settings}>
//           {images.map((image, index) => (
//             <div key={index} className="px-8">
//               <img
//                 src={image}
//                 alt={`Slide ${index + 1}`}
//                 className="w-full h-64 rounded-md object-cover cursor-pointer"
//                 onClick={() => handleZoom(index)}
//               />
//             </div>
//           ))}
//         </Slider>

//         {/* Zoomed Image Modal */}
//         {isZoomed && (
//           <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">

//             {/* Close Button */}
//             <button
//               className="absolute top-5 right-5 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={() => setIsZoomed(false)}
//             >
//               Close
//             </button>

//             {/* Previous Button */}
//             <button
//               className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handlePrevZoom}
//             >
//               Prev
//             </button>

//             {/* Zoomed Image */}
//             <div className="relative w-full sm:w-2/3 lg:w-1/2 max-h-1/2 flex justify-center items-center">
//               <img
//                 src={images[zoomedIndex]}
//                 alt={`Zoomed ${zoomedIndex + 1}`}
//                 className="w-full h-auto rounded-lg"
//               />
//             </div>

//             {/* Next Button */}
//             <button
//               className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handleNextZoom}
//             >
//               Next
//             </button>

//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GalleryWithState;





// import React, { useState } from "react";

// const images = [
//   "/gallery1.jpg",
//   "/gallery2.jpg",
//   "/gallery3.jpg",
//   "/gallery4.jpg",
//   "/gallery5.jpg",
//   "/gallery6.jpg",
//   "/gallery7.jpg",
//   "/gallery8.jpg",
//   "/gallery9.jpg",
//   "/gallery10.jpg",
//   "/gallery11.jpg",
//   "/gallery12.jpg",
//   "/gallery13.jpg",
//   "/gallery14.jpg",
// ];

// const GalleryWithState = () => {
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);
//   const [hovered, setHovered] = useState(null);

//   const handleZoom = (index) => {
//     setZoomedIndex(index);
//     setIsZoomed(true);
//   };

//   const handleNextZoom = () => {
//     setZoomedIndex((prev) => (prev + 1) % images.length);
//   };

//   const handlePrevZoom = () => {
//     setZoomedIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   return (
//     <div className="bg-[#eceef2] py-16">
//       <div className="max-w-7xl mx-auto px-5">
//         <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-black">
//           Gallery
//         </h1>

//         {/* 3 column grid with hover zoom */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           {images.slice(0, 3).map((image, index) => (
//             <div
//               key={index}
//               onMouseEnter={() => setHovered(index)}
//               onMouseLeave={() => setHovered(null)}
//               onClick={() => handleZoom(index)}
//               style={{
//                 overflow: "hidden",
//                 borderRadius: 16,
//                 height: 346,
//                 cursor: "pointer",
//               }}
//             >
//               <img
//                 src={image}
//                 alt={`Gallery ${index + 1}`}
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                   transition: "transform 0.5s ease-in-out",
//                   transform: hovered === index ? "scale(1.1)" : "scale(1)",
//                 }}
//               />
//             </div>
//           ))}
//         </div>

//         {/* Zoomed Image Modal */}
//         {isZoomed && (
//           <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
//             <button
//               className="absolute top-5 right-5 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={() => setIsZoomed(false)}
//             >
//               Close
//             </button>

//             <button
//               className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handlePrevZoom}
//             >
//               Prev
//             </button>

//             <div className="relative w-full sm:w-2/3 lg:w-1/2 flex justify-center items-center">
//               <img
//                 src={images[zoomedIndex]}
//                 alt={`Zoomed ${zoomedIndex + 1}`}
//                 className="w-full h-auto rounded-lg"
//               />
//             </div>

//             <button
//               className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handleNextZoom}
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GalleryWithState;




// import React, { useState } from "react";

// const images = [
//   "/gallery1.jpg",
//   "/gallery2.jpg",
//   "/gallery3.jpg",
//   "/gallery4.jpg",
//   "/gallery5.jpg",
//   "/gallery6.jpg",
//   "/gallery7.jpg",
//   "/gallery8.jpg",
//   "/gallery9.jpg",
//   "/gallery10.jpg",
//   "/gallery11.jpg",
//   "/gallery12.jpg",
//   "/gallery13.jpg",
//   "/gallery14.jpg",
// ];

// const GalleryWithState = () => {
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);
//   const [hovered, setHovered] = useState(null);

//   // Grid ki 3 tiles abhi kaun si image dikha rahi hain
//   const [tileImages, setTileImages] = useState([0, 1, 2]);
//   // Kis tile par click hua tha
//   const [activeTile, setActiveTile] = useState(0);

//   const handleZoom = (tileIndex) => {
//     setActiveTile(tileIndex);
//     setZoomedIndex(tileImages[tileIndex]);
//     setIsZoomed(true);
//   };

//   const handleClose = () => {
//     // Jis tile par click kiya tha, usme ab modal wali aakhri image dikhao
//     setTileImages((prev) => {
//       const updated = [...prev];
//       updated[activeTile] = zoomedIndex;
//       return updated;
//     });
//     setIsZoomed(false);
//   };

//   const handleNextZoom = () => {
//     setZoomedIndex((prev) => (prev + 1) % images.length);
//   };

//   const handlePrevZoom = () => {
//     setZoomedIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   return (
//     <div className="bg-[#eceef2] py-16">
//       <div className="max-w-7xl mx-auto px-5">
//         <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-black">
//           Gallery
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           {tileImages.map((imgIndex, tileIndex) => (
//             <div
//               key={tileIndex}
//               onMouseEnter={() => setHovered(tileIndex)}
//               onMouseLeave={() => setHovered(null)}
//               onClick={() => handleZoom(tileIndex)}
//               style={{
//                 overflow: "hidden",
//                 borderRadius: 16,
//                 height: 346,
//                 cursor: "pointer",
//               }}
//             >
//               <img
//                 src={images[imgIndex]}
//                 alt={`Gallery ${imgIndex + 1}`}
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                   transition: "transform 0.5s ease-in-out",
//                   transform: hovered === tileIndex ? "scale(1.1)" : "scale(1)",
//                 }}
//               />
//             </div>
//           ))}
//         </div>

//         {isZoomed && (
//           <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
//             <button
//               className="absolute top-5 right-5 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handleClose}
//             >
//               Close
//             </button>

//             <button
//               className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handlePrevZoom}
//             >
//               Prev
//             </button>

//             <div className="relative w-full sm:w-2/3 lg:w-1/2 flex justify-center items-center">
//               <img
//                 src={images[zoomedIndex]}
//                 alt={`Zoomed ${zoomedIndex + 1}`}
//                 className="w-full h-auto rounded-lg"
//               />
//             </div>

//             <button
//               className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
//               onClick={handleNextZoom}
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GalleryWithState;






import React, { useState } from "react";

const images = [
  "/gallery1.jpg",
  "/gallery2.jpg",
  "/gallery3.jpg",
  "/gallery4.jpg",
  "/gallery5.jpg",
  "/gallery6.jpg",
  "/gallery7.jpg",
  "/gallery8.jpg",
  "/gallery9.jpg",
  "/gallery10.jpg",
  "/gallery11.jpg",
  "/gallery12.jpg",
  "/gallery13.jpg",
  "/gallery14.jpg",
];

const total = images.length;
const wrap = (i) => ((i % total) + total) % total;

const GalleryWithState = () => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [hovered, setHovered] = useState(null);

  // Grid ki pehli image ka index (window ki shuruaat)
  const [offset, setOffset] = useState(0);
  // Window ki kaun si tile par click hua (0, 1 ya 2)
  const [activeTile, setActiveTile] = useState(0);

  const visible = [0, 1, 2].map((k) => wrap(offset + k));
  const zoomedIndex = wrap(offset + activeTile);

  const handleZoom = (tileIndex) => {
    setActiveTile(tileIndex);
    setIsZoomed(true);
  };

  const handleNextZoom = () => setOffset((prev) => wrap(prev + 1));
  const handlePrevZoom = () => setOffset((prev) => wrap(prev - 1));

  return (
    <div className="bg-[#eceef2] py-16">
      <div className="max-w-7xl mx-auto px-5">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-black">
          Gallery
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {visible.map((imgIndex, tileIndex) => (
            <div
              key={tileIndex}
              onMouseEnter={() => setHovered(tileIndex)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleZoom(tileIndex)}
              style={{
                overflow: "hidden",
                borderRadius: 16,
                height: 346,
                cursor: "pointer",
              }}
            >
              <img
                src={images[imgIndex]}
                alt={`Gallery ${imgIndex + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease-in-out",
                  transform: hovered === tileIndex ? "scale(1.1)" : "scale(1)",
                }}
              />
            </div>
          ))}
        </div>

        {isZoomed && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
            <button
              className="absolute top-5 right-5 bg-white text-black px-4 py-2 rounded-lg"
              onClick={() => setIsZoomed(false)}
            >
              Close
            </button>

            <button
              className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
              onClick={handlePrevZoom}
            >
              Prev
            </button>

            <div className="relative w-full sm:w-2/3 lg:w-1/2 flex justify-center items-center">
              <img
                src={images[zoomedIndex]}
                alt={`Zoomed ${zoomedIndex + 1}`}
                className="w-full h-auto rounded-lg"
              />
            </div>

            <button
              className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-lg"
              onClick={handleNextZoom}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryWithState;