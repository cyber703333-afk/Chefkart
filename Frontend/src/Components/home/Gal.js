// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";
// import axios from "axios";

// const GalleryAutoSlideZoom = () => {
//   const [images, setImages] = useState([]);
//   const cuisines = ["Indian", "Chinese", "Mexican", "Italian"];
//   const [currentCuisine, setCurrentCuisine] = useState(cuisines[0]);
//   const [centerIndex, setCenterIndex] = useState(0);

//   // Fetch images from backend
//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         const response = await axios.get("http://localhost:8000/food/getall");
//         setImages(response.data || []);
//       } catch (error) {
//         console.error("Error fetching food images:", error);
//       }
//     };

//     fetchImages();
//   }, []);

//   // Rotate cuisines every 2 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentCuisine((prevCuisine) => {
//         const currentIndex = cuisines.indexOf(prevCuisine);
//         const nextIndex = (currentIndex + 1) % cuisines.length;
//         return cuisines[nextIndex];
//       });
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   const settings = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     centerMode: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     pauseOnHover: true,
//     focusOnSelect: true,
//     afterChange: (current) => setCenterIndex(current),
//     responsive: [
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="bg-white py-12">
//       <div className="container mx-auto max-w-7xl px-5">
//         <h1 className="text-5xl text-gray-700 font-bold mb-8 text-center">
//           Craving{" "}
//           <span className="text-orange-500 font-bold">{currentCuisine}</span>{" "}
//           food? Our Multi-Cuisine Experts <br /> Have Got You!
//         </h1>

//         <Slider {...settings}>
//           {images.map((item, index) => (
//             <div key={item._id} className="px-20 mt-20 h-96 w-96">
//               <div
//                 className={`group transition-transform duration-500 ease-in-out ${
//                   index === centerIndex ? "scale-150" : "scale-90"
//                 }`}
//               >
//                 <img
//                   src={item.image}
//                   alt={`Food ${index}`}
//                   className="object-cover w-full h-full rounded-2xl"
//                 />
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default GalleryAutoSlideZoom;



import React, { useEffect, useState } from "react";

const ITEMS = [
  { cuisine: "Indian",  img: "/indian1.png" },
  { cuisine: "Chinese", img: "/chinese1.png" },
  { cuisine: "Mexican", img: "/mexican1.png" },
  { cuisine: "Italian", img: "/italian1.png" },
];

const GalleryAutoSlideZoom = () => {
  const [active, setActive] = useState(0);
  const n = ITEMS.length;

  useEffect(() => {
    const t = setInterval(() => {
      setActive((p) => (p + 1) % n);
    }, 2500);
    return () => clearInterval(t);
  }, [n]);

  const getPos = (i) => {
    const d = (i - active + n) % n;
    if (d === 0) return 0;
    if (d === 1) return 1;
    if (d === n - 1) return -1;
    return 2;
  };

  const styleFor = (d) => {
    const base = {
      transition: "transform 0.7s ease-in-out, opacity 0.7s ease-in-out",
      willChange: "transform, opacity",
    };
    if (d === 0)  return { ...base, transform: "translateX(0) scale(1)",      opacity: 1,   zIndex: 3 };
    if (d === 1)  return { ...base, transform: "translateX(85%) scale(0.7)",  opacity: 0.5, zIndex: 2 };
    if (d === -1) return { ...base, transform: "translateX(-85%) scale(0.7)", opacity: 0.5, zIndex: 2 };
    return { ...base, transform: "translateX(0) scale(0.4)", opacity: 0, zIndex: 1 };
  };

  return (
    <section className="bg-white pt-16 pb-10 overflow-hidden text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-700 px-4 leading-snug">
        Craving <span className="text-orange-500">{ITEMS[active].cuisine}</span> food?
        <br /> Our Multi-Cuisine Experts Have Got You!
      </h2>

      <div className="relative mt-12 h-[300px] md:h-[480px] flex justify-center items-center">
        {ITEMS.map((item, i) => (
          <img
            key={item.cuisine}
            src={item.img}
            alt={item.cuisine}
            style={styleFor(getPos(i))}
            className="absolute w-[240px] md:w-[420px] aspect-square object-contain"
          />
        ))}
      </div>
    </section>
  );
};

export default GalleryAutoSlideZoom;