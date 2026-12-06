// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";

// const GalleryAutoSlideZoom = () => {
//   const images = [
//     "https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FItalian_168d980a5a.webp&w=1920&q=75",
//     "https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FMexican_9e7092cb2b.webp&w=1920&q=75",
//     "https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2Ftop_view_delicious_noodles_concept_9283eeb6c4.webp&w=1920&q=75",
//     "https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FMexican_9e7092cb2b.webp&w=1920&q=75",
  
//   ];

//   const cuisines = ["Indian", "Chinese", "Mexican", "Italian"];
//   const [currentCuisine, setCurrentCuisine] = useState(cuisines[0]);
//   const [centerIndex, setCenterIndex] = useState(0); // To track the centered slide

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
//     afterChange: (current) => setCenterIndex(current), // Update the center index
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
//         <h1 className="text-5xl  text-gray-700 font-bold mb-8 text-center">
//           Craving{" "}
//           <span className="text-orange-500 font-bold">{currentCuisine}</span>{" "}
//           food? Our Multi-Cuisine Experts <br /> Have Got You!
//         </h1>

//         {/* Image Slider */}
//         <Slider {...settings}>
//           {images.map((image, index) => (
//             <div key={index} className="px-20  mt-20 h-96 6 w-96">
//               <div
//                 className={`group transition-transform duration-500 ease-in-out ${
//                   index === centerIndex ? "scale-150" : "scale-90"
//                 }`}
//               >
//                 <img
//                   src={image}
//                   alt={`Slide ${index}`}
//                   width="1200px" 
//                   height="1200px"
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



// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";

// const GalleryAutoSlideZoom = () => {
//   const images = [
//     "/Italian_168d980a5a.webp",
//     "/Mexican_9e7092cb2b.webp",
//     "/top_view_delicious_noodles_concept_9283eeb6c4.webp",
//     "/Mexican_9e7092cb2b.webp",
//   ];

//   const cuisines = ["Indian", "Chinese", "Mexican", "Italian"];

//   const [currentCuisine, setCurrentCuisine] = useState(cuisines[0]);
//   const [centerIndex, setCenterIndex] = useState(0);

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
//           <span className="text-orange-500 font-bold">
//             {currentCuisine}
//           </span>{" "}
//           food? Our Multi-Cuisine Experts
//           <br />
//           Have Got You!
//         </h1>

//         {/* Image Slider */}
//         <Slider {...settings}>
//           {images.map((image, index) => (
//             <div
//               key={index}
//               className="px-20 mt-20 h-96 w-96"
//             >
//               <div
//                 className={`group transition-transform duration-500 ease-in-out ${
//                   index === centerIndex ? "scale-150" : "scale-90"
//                 }`}
//               >
//                 <img
//                   src={image}
//                   alt={`Slide ${index}`}
//                   width="1200"
//                   height="1200"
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





// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";

// const GalleryAutoSlideZoom = () => {
//   const images = [
//     "/slider1.png",
//     "/slider2.png",
//     "/slider3.png",
//     "/slider4.png",
//   ];

//   const cuisines = ["Indian", "Chinese", "Mexican", "Italian"];
//   const [currentCuisine, setCurrentCuisine] = useState(cuisines[0]);
//   const [centerIndex, setCenterIndex] = useState(0); // To track the centered slide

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
//     afterChange: (current) => setCenterIndex(current), // Update the center index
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
//         <h1 className="text-5xl  text-gray-700 font-bold mb-8 text-center">
//           Craving{" "}
//           <span className="text-orange-500 font-bold">{currentCuisine}</span>{" "}
//           food? Our Multi-Cuisine Experts <br /> Have Got You!
//         </h1>

//         {/* Image Slider */}
//         <Slider {...settings}>
//           {images.map((image, index) => (
//             <div key={index} className="px-20  mt-20 h-96 6 w-96">
//               <div
//                 className={`group transition-transform duration-500 ease-in-out ${
//                   index === centerIndex ? "scale-150" : "scale-90"
//                 }`}
//               >
//                 <img
//                   src={image}
//                   alt={`Slide ${index}`}
//                   width="1200px" 
//                   height="1200px"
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





// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";

// // Jitni photos tumne save ki hain utni hi entries rakho.
// // Extension (.png/.webp/.jpg) wahi likho jo public/ me file ka hai.
// // const cuisineData = [
// //   { name: "Indian", images: ["/indian1.png", "/indian2.png", "/indian3.png"] },
// //   { name: "Chinese", images: ["/chinese1.png", "/chinese2.png", "/chinese3.png"] },
// //   { name: "Mexican", images: ["/mexican1.png", "/mexican2.png", "/mexican3.png"] },
// //   { name: "Italian", images: ["/italian1.png", "/italian2.png", "/italian3.png"] },
// // ];

// const ITEMS = [
//   { cuisine: "Indian",  img: "/indian1.png" },
//   { cuisine: "Chinese", img: "/chinese1.png" },
//   { cuisine: "Mexican", img: "/mexican1.png" },
//   { cuisine: "Italian", img: "/italian1.png" },
// ];

// const GalleryAutoSlideZoom = () => {
//   const [index, setIndex] = useState(0);
//   const [centerIndex, setCenterIndex] = useState(0);
//   const current = cuisineData[index];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((i) => (i + 1) % cuisineData.length);
//       setCenterIndex(0);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   const settings = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     centerMode: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 1500,
//     arrows: false,
//     pauseOnHover: true,
//     afterChange: (c) => setCenterIndex(c),
//     responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }],
//   };

//   return (
//     <div className="bg-white py-12">
//       <div className="container mx-auto max-w-7xl px-5">
//         <h1 className="text-5xl text-gray-600 font-bold mb-8 text-center leading-snug">
//           Craving{" "}
//           <span className="text-green-900 font-bold">{current.name}</span> food?
//           Our multi-cuisine <br /> experts have got you!
//         </h1>

//         {/* key badalne se cuisine change hote hi slider reset hota hai */}
//         <Slider key={current.name} {...settings}>
//           {current.images.map((image, i) => (
//             <div key={i} className="px-6 mt-10">
//               <div
//                 className={`transition-transform duration-500 ease-in-out ${
//                   i === centerIndex ? "scale-110" : "scale-90"
//                 }`}
//               >
//                 <img
//                   src={image}
//                   alt={`${current.name} ${i + 1}`}
//                   className="w-full h-80 object-contain"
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



// import React, { useEffect, useState } from "react";

// const ITEMS = [
//   { cuisine: "Indian",  img: "/indian1.png" },
//   { cuisine: "Chinese", img: "/chinese1.png" },
//   { cuisine: "Mexican", img: "/mexican1.png" },
//   { cuisine: "Italian", img: "/italian1.png" },
// ];

// const GalleryAutoSlideZoom = () => {
//   const [active, setActive] = useState(0);
//   const n = ITEMS.length;

//   useEffect(() => {
//     const t = setInterval(() => setActive((p) => (p + 1) % n), 2500);
//     return () => clearInterval(t);
//   }, [n]);

//   const getPos = (i) => {
//     let d = (i - active + n) % n;
//     if (d === n - 1) d = -1;
//     return d;
//   };

//   const styleFor = (d) => {
//     if (d === 0) return { transform: "translateX(0) scale(1)", opacity: 1, zIndex: 3 };
//     if (d === 1) return { transform: "translateX(85%) scale(0.7)", opacity: 0.5, zIndex: 2 };
//     if (d === -1) return { transform: "translateX(-85%) scale(0.7)", opacity: 0.5, zIndex: 2 };
//     return { transform: "translateX(0) scale(0.4)", opacity: 0, zIndex: 1 };
//   };

//   return (
//     <section className="bg-white pt-16 pb-10 overflow-hidden text-center">
//       <h2 className="text-3xl md:text-5xl font-bold text-gray-600 px-4 leading-snug">
//         Craving{" "}
//         <span className="text-orange-500">{ITEMS[active].cuisine}</span> food?
//         <br /> Our multi-cuisine experts have got you!
//       </h2>

//       <div className="relative mt-12 h-[300px] md:h-[480px] flex justify-center items-center">
//         {ITEMS.map((item, i) => (
//           <img
//             key={item.cuisine}
//             src={item.img}
//             alt={item.cuisine}
//             style={styleFor(getPos(i))}
//             className="absolute w-[240px] md:w-[420px] aspect-square object-contain transition-all duration-700 ease-in-out"
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default GalleryAutoSlideZoom;









// import React, { useEffect, useState } from "react";

// const ITEMS = [
//   { cuisine: "Indian",  img: "/indian1.png" },
//   { cuisine: "Chinese", img: "/chinese1.png" },
//   { cuisine: "Mexican", img: "/mexican1.png" },
//   { cuisine: "Italian", img: "/italian1.png" },
// ];

// const GalleryAutoSlideZoom = () => {
//   const [active, setActive] = useState(0);
//   const n = ITEMS.length;

//   useEffect(() => {
//     const t = setInterval(() => {
//       setActive((p) => (p + 1) % n);
//     }, 2500);
//     return () => clearInterval(t);
//   }, [n]);

//   // -1 = left, 0 = center, 1 = right, 2 = hidden (peeche)
//   const getPos = (i) => {
//     const d = (i - active + n) % n;
//     if (d === 0) return 0;
//     if (d === 1) return 1;
//     if (d === n - 1) return -1;
//     return 2;
//   };

//   const styleFor = (d) => {
//     const base = {
//       transition: "transform 1s ease-in-out, opacity 1s ease-in-out",
//       willChange: "transform, opacity",
//     };
//     if (d === 0)  return { ...base, transform: "translateX(0) scale(1)",     opacity: 1,   zIndex: 3 };
//     if (d === 1)  return { ...base, transform: "translateX(85%) scale(0.7)",  opacity: 0.5, zIndex: 2 };
//     if (d === -1) return { ...base, transform: "translateX(-85%) scale(0.7)", opacity: 0.5, zIndex: 2 };
//     return { ...base, transform: "translateX(0) scale(0.4)", opacity: 0, zIndex: 1 };
//   };

//   return (
//     <section className="bg-white pt-16 pb-10 overflow-hidden text-center">
//       <h2 className="text-3xl md:text-5xl font-bold text-gray-600 px-4 leading-snug">
//         Craving{" "}
//         <span className="text-orange-500">{ITEMS[active].cuisine}</span> food?
//         <br /> Our multi-cuisine experts have got you!
//       </h2>

//       <div className="relative mt-12 h-[300px] md:h-[480px] flex justify-center items-center">
//         {ITEMS.map((item, i) => (
//           <img
//             key={item.cuisine}
//             src={item.img}
//             alt={item.cuisine}
//             style={styleFor(getPos(i))}
//             className="absolute w-[240px] md:w-[420px] aspect-square object-contain"
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default GalleryAutoSlideZoom;









// import React, { useEffect, useState } from "react";

// const ITEMS = [
//   { cuisine: "Indian",  img: "/indian1.png" },
//   { cuisine: "Chinese", img: "/chinese1.png" },
//   { cuisine: "Mexican", img: "/mexican1.png" },
//   { cuisine: "Italian", img: "/italian1.png" },
// ];

// const GalleryAutoSlideZoom = () => {
//   const [active, setActive] = useState(0);
//   const n = ITEMS.length;

//   useEffect(() => {
//     const t = setInterval(() => {
//       setActive((p) => (p + 1) % n);
//     }, 2500);
//     return () => clearInterval(t);
//   }, [n]);

//   // -1 = left, 0 = center, 1 = right, 2 = hidden
//   const getPos = (i) => {
//     const d = (i - active + n) % n;
//     if (d === 0) return 0;
//     if (d === 1) return 1;
//     if (d === n - 1) return -1;
//     return 2;
//   };

//   const styleFor = (d) => {
//     const base = {
//       transition: "transform 0.5s ease-in-out, opacity 0.5s ease-in-out",
//       willChange: "transform, opacity",
//     };
//     if (d === 0)  return { ...base, transform: "translateX(0) scale(1)",      opacity: 1,   zIndex: 3 };
//     if (d === 1)  return { ...base, transform: "translateX(85%) scale(0.7)",  opacity: 0.5, zIndex: 2 };
//     if (d === -1) return { ...base, transform: "translateX(-85%) scale(0.7)", opacity: 0.5, zIndex: 2 };
//     return { ...base, transform: "translateX(0) scale(0.4)", opacity: 0, zIndex: 1 };
//   };

//   return (
//     <section className="bg-white pt-16 pb-10 overflow-hidden text-center">
//       <h2 className="text-3xl md:text-5xl font-bold text-gray-600 px-4 leading-snug">
//         Craving{" "}
//         <span className="text-orange-500">{ITEMS[active].cuisine}</span> food?
//         <br /> Our multi-cuisine experts have got you!
//       </h2>

//       <div className="relative mt-12 h-[300px] md:h-[480px] flex justify-center items-center">
//         {ITEMS.map((item, i) => (
//           <img
//             key={item.cuisine}
//             src={item.img}
//             alt={item.cuisine}
//             style={styleFor(getPos(i))}
//             className="absolute w-[240px] md:w-[420px] aspect-square object-contain"
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default GalleryAutoSlideZoom;



// import React, { useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const ITEMS = [
//   { cuisine: "Indian",  img: "/indian1.png" },
//   { cuisine: "Chinese", img: "/chinese1.png" },
//   { cuisine: "Mexican", img: "/mexican1.png" },
//   { cuisine: "Italian", img: "/italian1.png" },
// ];

// const GalleryAutoSlideZoom = () => {
//   const [centerIndex, setCenterIndex] = useState(0);

//   const settings = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     centerMode: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 2000, // kitne ms baad agla (yahi ek time badalna hai)
//     speed: 500,          // slide sarakne ki speed
//     arrows: false,
//     pauseOnHover: false,
//     // slide badalte hi heading ka word bhi badal jata hai
//     beforeChange: (_old, next) => setCenterIndex(next),
//     responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }],
//   };

//   return (
//     <div className="bg-white py-12 overflow-hidden">
//       <div className="container mx-auto max-w-7xl px-5">
//         <h1 className="text-3xl md:text-5xl text-gray-700 font-bold mb-8 text-center">
//           Craving{" "}
//           <span className="text-orange-500 font-bold">
//             {ITEMS[centerIndex].cuisine}
//           </span>{" "}
//           food? Our Multi-Cuisine Experts <br /> Have Got You!
//         </h1>

//         <Slider {...settings}>
//           {ITEMS.map((item, index) => (
//             <div key={item.cuisine} className="px-10 mt-16">
//               <div
//                 className={`transition-transform duration-500 ease-in-out ${
//                   index === centerIndex ? "scale-125" : "scale-90 opacity-60"
//                 }`}
//               >
//                 <img
//                   src={item.img}
//                   alt={item.cuisine}
//                   className="w-full h-72 object-contain"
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





// import React, { useEffect, useState } from "react";

// const ITEMS = [
//   { cuisine: "Indian",  img: "/indian1.png" },
//   { cuisine: "Chinese", img: "/chinese1.png" },
//   { cuisine: "Mexican", img: "/mexican1.png" },
//   { cuisine: "Italian", img: "/italian1.png" },
// ];

// const GalleryAutoSlideZoom = () => {
//   const [active, setActive] = useState(0);
//   const n = ITEMS.length;

//   useEffect(() => {
//     const t = setInterval(() => {
//       setActive((p) => (p + 1) % n);
//     }, 2500);
//     return () => clearInterval(t);
//   }, [n]);

//   const prev = ITEMS[(active - 1 + n) % n];
//   const current = ITEMS[active];
//   const next = ITEMS[(active + 1) % n];

//   return (
//     <section className="bg-white pt-16 pb-10 overflow-hidden text-center">
    
//   {/* <p style={{ color: "red", fontSize: 24 }}>NEW FILE LOADED</p> */}
//       <h2 className="text-3xl md:text-5xl font-bold text-gray-600 px-4 leading-snug">
//         Craving <span className="text-orange-500">{current.cuisine}</span> food?
//         <br /> Our multi-cuisine experts have got you!
//       </h2>

//       <div className="mt-12 flex justify-center items-center gap-2 md:gap-6 h-[300px] md:h-[480px]">
//         {/* Left (halki) */}
//         <img
//           src={prev.img}
//           alt={prev.cuisine}
//           className="hidden md:block w-[260px] aspect-square object-contain opacity-50 scale-75 transition-all duration-500"
//         />

//         {/* Center (badi) - heading wale naam ki image */}
//         <img
//           key={current.cuisine}
//           src={current.img}
//           alt={current.cuisine}
//           className="w-[240px] md:w-[420px] aspect-square object-contain scale-100 transition-all duration-500"
//         />

//         {/* Right (halki) */}
//         <img
//           src={next.img}
//           alt={next.cuisine}
//           className="hidden md:block w-[260px] aspect-square object-contain opacity-50 scale-75 transition-all duration-500"
//         />
//       </div>
//     </section>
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
      <h2 className="text-3xl md:text-5xl font-bold text-gray-600 px-4 leading-snug">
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



