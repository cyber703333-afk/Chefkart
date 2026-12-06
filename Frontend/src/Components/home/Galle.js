// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";
// import axios from "axios";

// const GalleryWithState = () => {
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);
//   const [images, setImages] = useState([]);

//   // Fetch images from API on mount
//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         const response = await axios.get("http://localhost:8000/foodGall/getall");
//         setImages(response.data); // Store API image data
//       } catch (error) {
//         console.error("Failed to fetch gallery images:", error);
//       }
//     };

//     fetchImages();
//   }, []);

//   const settings = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     draggable: true,
//     centerMode: true,
//     focusOnSelect: true,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: { slidesToShow: 2 },
//       },
//       {
//         breakpoint: 768,
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   };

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
//     <div className="bg-[#f1f1f1] py-12">
//       <div className="container mx-auto max-w-7xl px-5">
//         <h1 className="text-3xl font-bold mb-8 text-center">Image Gallery</h1>

//         {/* Image Slider */}
//         <Slider {...settings}>
//           {images.map((img, index) => (
//             <div key={img._id} className="px-8">
//               <img
//                 src={img.image}
//                 alt={`Slide ${index}`}
//                 className="w-full h-64 rounded-md object-cover cursor-pointer"
//                 onClick={() => handleZoom(index)}
//               />
//             </div>
//           ))}
//         </Slider>

//         {/* Zoomed Modal */}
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

//             <div className="relative w-full sm:w-2/3 lg:w-1/2 max-h-1/2 flex justify-center items-center">
//               <img
//                 src={images[zoomedIndex]?.image}
//                 alt={`Zoomed ${zoomedIndex}`}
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





// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const GalleryWithState = () => {
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);
//   const [images, setImages] = useState([]);

//   // Fetch images from API on mount
//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         const response = await axios.get("http://localhost:8000/foodGall/getall");
//         setImages(response.data || []);
//       } catch (error) {
//         console.error("Failed to fetch gallery images:", error);
//       }
//     };

//     fetchImages();
//   }, []);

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
//           {images.slice(0, 3).map((img, index) => (
//             <div
//               key={img._id}
//               className="overflow-hidden rounded-2xl h-[346px] cursor-pointer"
//               onClick={() => handleZoom(index)}
//             >
//               <img
//                 src={img.image}
//                 alt={`Gallery ${index + 1}`}
//                 className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
//               />
//             </div>
//           ))}
//         </div>

//         {/* Zoomed Modal */}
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
//                 src={images[zoomedIndex]?.image}
//                 alt={`Zoomed ${zoomedIndex}`}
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





// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const GalleryWithState = () => {
//   const [isZoomed, setIsZoomed] = useState(false);
//   const [zoomedIndex, setZoomedIndex] = useState(0);
//   const [images, setImages] = useState([]);
//   const [hovered, setHovered] = useState(null);

//   // Fetch images from API on mount
//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         const response = await axios.get("http://localhost:8000/foodGall/getall");
//         setImages(response.data || []);
//       } catch (error) {
//         console.error("Failed to fetch gallery images:", error);
//       }
//     };

//     fetchImages();
//   }, []);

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
//           {images.slice(0, 3).map((img, index) => (
//             <div
//               key={img._id}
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
//                 src={img.image}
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

//         {/* Zoomed Modal */}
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
//                 src={images[zoomedIndex]?.image}
//                 alt={`Zoomed ${zoomedIndex}`}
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




import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

const GalleryWithState = () => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomedIndex, setZoomedIndex] = useState(0);
  const [images, setImages] = useState([]);
  const [hovered, setHovered] = useState(null);

  const n = images.length;

  // Fetch images from API on mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get("http://localhost:8000/foodGall/getall");
        setImages(response.data || []);
      } catch (error) {
        console.error("Failed to fetch gallery images:", error);
      }
    };

    fetchImages();
  }, []);

  const handleZoom = (index) => {
    setZoomedIndex(index);
    setIsZoomed(true);
  };

  const handleNextZoom = useCallback(() => {
    if (n === 0) return;
    setZoomedIndex((prev) => (prev + 1) % n);
  }, [n]);

  const handlePrevZoom = useCallback(() => {
    if (n === 0) return;
    setZoomedIndex((prev) => (prev - 1 + n) % n);
  }, [n]);

  // Keyboard: Esc, left/right arrows
  useEffect(() => {
    if (!isZoomed) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsZoomed(false);
      if (e.key === "ArrowRight") handleNextZoom();
      if (e.key === "ArrowLeft") handlePrevZoom();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isZoomed, handleNextZoom, handlePrevZoom]);

  // Current image ke hisaab se position: -1 left, 0 center, 1 right, baaki hidden
  const getOffset = (i) => {
    let d = (i - zoomedIndex + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  const styleFor = (d) => {
    const base = {
      position: "absolute",
      top: "50%",
      left: "50%",
      height: "70vh",
      maxWidth: "60vw",
      objectFit: "contain",
      borderRadius: 12,
      transition: "transform 0.5s ease-in-out, opacity 0.5s ease-in-out",
    };
    if (d === 0)
      return { ...base, transform: "translate(-50%, -50%) scale(1)", opacity: 1, zIndex: 3 };
    if (d === 1)
      return { ...base, transform: "translate(40%, -50%) scale(0.7)", opacity: 0.4, zIndex: 2, cursor: "pointer" };
    if (d === -1)
      return { ...base, transform: "translate(-140%, -50%) scale(0.7)", opacity: 0.4, zIndex: 2, cursor: "pointer" };
    return {
      ...base,
      transform: `translate(${d > 0 ? "140%" : "-240%"}, -50%) scale(0.5)`,
      opacity: 0,
      zIndex: 1,
      pointerEvents: "none",
    };
  };

  return (
    <div className="bg-[#eceef2] py-16">
      <div className="max-w-7xl mx-auto px-5">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-black">
          Gallery
        </h1>

        {/* 3 column grid with hover zoom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {images.slice(0, 3).map((img, index) => (
            <div
              key={img._id}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleZoom(index)}
              style={{
                overflow: "hidden",
                borderRadius: 16,
                height: 346,
                cursor: "pointer",
              }}
            >
              <img
                src={img.image}
                alt={`Gallery ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease-in-out",
                  transform: hovered === index ? "scale(1.1)" : "scale(1)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Zoomed Slider Modal */}
      {isZoomed && n > 0 && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          style={{ background: "rgba(0,0,0,0.92)" }}
        >
          <button
            className="absolute top-5 right-5 z-10 bg-white text-black px-4 py-2 rounded-lg"
            onClick={() => setIsZoomed(false)}
          >
            Close
          </button>

          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 z-10 bg-white text-black px-4 py-2 rounded-lg"
            onClick={handlePrevZoom}
          >
            Prev
          </button>

          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 z-10 bg-white text-black px-4 py-2 rounded-lg"
            onClick={handleNextZoom}
          >
            Next
          </button>

          {/* Saari images ek saath render, position se slide hoti hain */}
          <div className="relative w-full h-full">
            {images.map((img, i) => {
              const d = getOffset(i);
              return (
                <img
                  key={img._id}
                  src={img.image}
                  alt={`Zoomed ${i + 1}`}
                  style={styleFor(d)}
                  onClick={() => {
                    if (d === 1) handleNextZoom();
                    if (d === -1) handlePrevZoom();
                  }}
                />
              );
            })}
          </div>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white text-sm">
            {zoomedIndex + 1} / {n}
          </p>
        </div>
      )}
    </div>
  );
};

export default GalleryWithState;