// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";

// const Carousel = () => {
//   const [slides, setSlides] = useState([]);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const carouselRef = useRef(null);

//   // Fetch slides from API
//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/crousel/get");
//         const formattedSlides = res.data.map((item) => ({
//           title: item.title || "",
//           description: item.content || "",
//           bgImage: item.image || "",
//           action: item.action || "",
//         }));
//         setSlides(formattedSlides);
//       } catch (error) {
//         console.error("Failed to fetch carousel data:", error);
//       }
//     };

//     fetchSlides();
//   }, []);

//   // Auto-slide
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (slides.length ? (prev + 1) % slides.length : 0));
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [slides]);

//   // Scroll to active slide
//   useEffect(() => {
//     if (carouselRef.current) {
//       carouselRef.current.scrollTo({
//         left: carouselRef.current.offsetWidth * currentSlide,
//         behavior: "smooth",
//       });
//     }
//   }, [currentSlide]);

//   if (!slides.length) {
//     return <div className="text-center mt-10">Loading slides...</div>;
//   }

//   return (
//     <div className="relative w-[100vw] h-[80vh] overflow-hidden">
//       <div
//         ref={carouselRef}
//         className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory h-full"
//       >
//         {slides.map((slide, index) => (
//           <div
//             key={index}
//             className="w-full flex-shrink-0 h-full snap-start bg-cover bg-center flex items-center"
//             style={{
//               backgroundImage: `url(${slide.bgImage})`,
//             }}
//           >
//             <div className="bg-black/50 w-full h-full flex items-center p-6 md:p-16">
//               <div className="w-full md:w-1/2 text-white">
//                 <h2 className="text-2xl md:text-4xl font-bold mt-3">
//                   {slide.title}
//                 </h2>
//                 <p className="text-base md:text-xl mt-4">{slide.description}</p>
//                 <button className="bg-orange-500 text-white font-bold text-lg md:text-xl px-6 py-3 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300">
//                   {slide.action || "ChefKart से जुड़ें"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Indicators */}
//       <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex justify-center space-x-2">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentSlide(index)}
//             className={`h-3 w-3 rounded-full ${
//               currentSlide === index ? "bg-white" : "bg-gray-400"
//             }`}
//           ></button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;





// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";

// // Jis slide me MongoDB se `link` nahi aayega, wahan ye link khulega.
// // Apni app ka asli Play Store / App Store link yahan daalo.
// const DEFAULT_APP_LINK = "https://play.google.com/store/apps/details?id=YOUR_APP_ID";

// const Carousel = () => {
//   const [slides, setSlides] = useState([]);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const carouselRef = useRef(null);

//   // Fetch slides from API
//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/crousel/get");
//         const formattedSlides = res.data.map((item) => ({
//           title: item.title || "",
//           description: item.content || "",
//           bgImage: item.image || "",
//           action: item.action || "",
//           link: item.link || DEFAULT_APP_LINK,
//         }));
//         setSlides(formattedSlides);
//       } catch (error) {
//         console.error("Failed to fetch carousel data:", error);
//       }
//     };

//     fetchSlides();
//   }, []);

//   // Auto-slide
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (slides.length ? (prev + 1) % slides.length : 0));
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [slides]);

//   // Scroll to active slide
//   useEffect(() => {
//     if (carouselRef.current) {
//       carouselRef.current.scrollTo({
//         left: carouselRef.current.offsetWidth * currentSlide,
//         behavior: "smooth",
//       });
//     }
//   }, [currentSlide]);

//   if (!slides.length) {
//     return <div className="text-center mt-10">Loading slides...</div>;
//   }

//   return (
//     <div className="relative w-full h-[80vh] overflow-hidden">
//       <div
//         ref={carouselRef}
//         className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory h-full"
//       >
//         {slides.map((slide, index) => (
//           <div
//             key={index}
//             className="w-full flex-shrink-0 h-full snap-start bg-cover bg-center flex items-center"
//             style={{
//               backgroundImage: `url(${slide.bgImage})`,
//             }}
//           >
//             <div className="bg-black/50 w-full h-full flex items-center p-6 md:p-16">
//               <div className="w-full md:w-1/2 text-white">
//                 <h2 className="text-2xl md:text-4xl font-bold mt-3">
//                   {slide.title}
//                 </h2>
//                 <p className="text-base md:text-xl mt-4">{slide.description}</p>
//                 <a
//                   href={slide.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block bg-orange-500 text-white font-bold text-lg md:text-xl px-6 py-3 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300"
//                 >
//                   {slide.action || "Download App"}
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Indicators */}
//       <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex justify-center space-x-2">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentSlide(index)}
//             className={`h-3 w-3 rounded-full ${
//               currentSlide === index ? "bg-white" : "bg-gray-400"
//             }`}
//           ></button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;




// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";

// const DEFAULT_APP_LINK = "https://play.google.com/store/apps/details?id=YOUR_APP_ID";

// const Carousel = () => {
//   const [slides, setSlides] = useState([]);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const carouselRef = useRef(null);

//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/crousel/get");
//         const formattedSlides = res.data.map((item) => ({
//           title: item.title || "",
//           description: item.content || "",
//           bgImage: item.image || "",
//           action: item.action || "",
//           link: item.link || DEFAULT_APP_LINK,
//         }));
//         setSlides(formattedSlides);
//       } catch (error) {
//         console.error("Failed to fetch carousel data:", error);
//       }
//     };
//     fetchSlides();
//   }, []);

//   // Auto-slide
//   useEffect(() => {
//     if (slides.length < 2) return;
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [slides]);

//   // Scroll to active slide
//   useEffect(() => {
//     if (carouselRef.current) {
//       carouselRef.current.scrollTo({
//         left: carouselRef.current.offsetWidth * currentSlide,
//         behavior: "smooth",
//       });
//     }
//   }, [currentSlide]);

//   if (!slides.length) {
//     return <div className="text-center mt-10">Loading slides...</div>;
//   }

//   return (
//     <div className="relative w-full h-[85vh] overflow-hidden">
//       <div
//         ref={carouselRef}
//         className="flex overflow-x-hidden h-full"
//       >
//         {slides.map((slide, index) => (
//           <div
//             key={index}
//             className="w-full flex-shrink-0 h-full bg-cover bg-center flex items-center"
//             style={{ backgroundImage: `url(${slide.bgImage})` }}
//           >
//             <div className="bg-black/20 w-full h-full flex items-center px-8 md:px-32">
//               <div className="w-full md:w-3/5 text-white">
//                 <h2 className="text-4xl md:text-6xl font-bold leading-tight">
//                   {slide.title}
//                 </h2>
//                 <p className="text-lg md:text-2xl mt-6">{slide.description}</p>
//                 <a
//                   href={slide.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block bg-[#ff8a00] text-white font-bold text-xl px-8 py-4 rounded-lg mt-8 hover:bg-orange-600 transition"
//                 >
//                   {slide.action || "Download App"}
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Dash indicators (original jaisa) */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentSlide(index)}
//             aria-label={`Slide ${index + 1}`}
//             className={`h-1 w-24 rounded ${
//               currentSlide === index ? "bg-orange-500" : "bg-white"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const DEFAULT_APP_LINK = "/register-chef";

// const Carousel = () => {
//   const [slides, setSlides] = useState([]);
//   const [currentSlide, setCurrentSlide] = useState(0);

//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/crousel/get");
//         const formattedSlides = res.data.map((item) => ({
//           title: item.title || "",
//           description: item.content || "",
//           bgImage: item.image || "",
//           action: item.action || "",
//           link: item.link || DEFAULT_APP_LINK,
//         }));
//         setSlides(formattedSlides);
//       } catch (error) {
//         console.error("Failed to fetch carousel data:", error);
//       }
//     };
//     fetchSlides();
//   }, []);

//   // Auto-slide: 1 -> 2 -> 3 -> 1
//   useEffect(() => {
//     if (slides.length < 2) return;
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [slides, currentSlide]);

//   if (!slides.length) {
//     return <div className="text-center mt-10">Loading slides...</div>;
//   }

//   return (
//     <div className="relative w-full h-[85vh] overflow-hidden bg-black">
//       {slides.map((slide, index) => (
//         <div
//           key={index}
//           className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
//             index === currentSlide
//               ? "opacity-100 z-10"
//               : "opacity-0 z-0 pointer-events-none"
//           }`}
//           style={{ backgroundImage: `url(${slide.bgImage})` }}
//         >
//           <div className="bg-black/20 w-full h-full flex items-center px-8 md:px-32">
//             <div className="w-full md:w-3/5 text-white">
//               <h2 className="text-4xl md:text-6xl font-bold leading-tight">
//                 {slide.title}
//               </h2>
//               <p className="text-lg md:text-2xl mt-6">{slide.description}</p>
//               <a
//                 href={slide.link}
//                 className="inline-block bg-[#ff8a00] text-white font-bold text-xl px-8 py-4 rounded-lg mt-8 hover:bg-orange-600 transition"
//               >
//                 {slide.action || "Download App"}
//               </a>
//             </div>
//           </div>
//         </div>
//       ))}

//       {/* Dash indicators */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentSlide(index)}
//             aria-label={`Slide ${index + 1}`}
//             className={`h-1 w-24 rounded ${
//               currentSlide === index ? "bg-orange-500" : "bg-white"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;




// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";

// const DEFAULT_APP_LINK = "/register-chef";

// const Carousel = () => {
//   const [slides, setSlides] = useState([]);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const carouselRef = useRef(null);

//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/crousel/get");
//         const formattedSlides = res.data.map((item) => ({
//           title: item.title || "",
//           description: item.content || "",
//           bgImage: item.image || "",
//           action: item.action || "",
//           link: item.link || DEFAULT_APP_LINK,
//         }));
//         setSlides(formattedSlides);
//       } catch (error) {
//         console.error("Failed to fetch carousel data:", error);
//       }
//     };
//     fetchSlides();
//   }, []);

//   // Auto-slide: index slides.length tak jayega (wo clone hai)
//   useEffect(() => {
//     if (slides.length < 2) return;
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => prev + 1);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [slides.length]);

//   // Scroll to active slide
//   useEffect(() => {
//     const el = carouselRef.current;
//     if (!el || !slides.length) return;

//     el.scrollTo({
//       left: el.offsetWidth * currentSlide,
//       behavior: "smooth",
//     });

//     // Clone par pahunch gaye: smooth scroll khatam hone ke baad chupke se slide 1 par jump
//     if (currentSlide === slides.length) {
//       const t = setTimeout(() => {
//         el.scrollTo({ left: 0, behavior: "auto" });
//         setCurrentSlide(0);
//       }, 800);
//       return () => clearTimeout(t);
//     }
//   }, [currentSlide, slides.length]);

//   if (!slides.length) {
//     return <div className="text-center mt-10">Loading slides...</div>;
//   }

//   // Slides + pehli slide ki clone end mein
//   const allSlides = slides.length > 1 ? [...slides, slides[0]] : slides;
//   const activeDot = currentSlide % slides.length;

//   return (
//     <div className="relative w-full h-[85vh] overflow-hidden">
//       <div ref={carouselRef} className="flex overflow-x-hidden h-full">
//         {allSlides.map((slide, index) => (
//           <div
//             key={index}
//             className="w-full flex-shrink-0 h-full bg-cover bg-center flex items-center"
//             style={{ backgroundImage: `url(${slide.bgImage})` }}
//           >
//             <div className="bg-black/20 w-full h-full flex items-center px-8 md:px-32">
//               <div className="w-full md:w-3/5 text-white">
//                 <h2 className="text-4xl md:text-6xl font-bold leading-tight">
//                   {slide.title}
//                 </h2>
//                 <p className="text-lg md:text-2xl mt-6">{slide.description}</p>
//                 <a
//                   href={slide.link}
//                   className="inline-block bg-[#ff8a00] text-white font-bold text-xl px-8 py-4 rounded-lg mt-8 hover:bg-orange-600 transition"
//                 >
//                   {slide.action || "Download App"}
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Dash indicators */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentSlide(index)}
//             aria-label={`Slide ${index + 1}`}
//             className={`h-1 w-24 rounded ${
//               activeDot === index ? "bg-orange-500" : "bg-white"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const DEFAULT_APP_LINK = "/register-chef";
// const SLIDE_INTERVAL = 5000; // kitni der slide rukti hai
// const SLIDE_SPEED = 1200;    // scroll kitni dheere ho (ms), badhao = slow

// const Carousel = () => {
//   const [slides, setSlides] = useState([]);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [animate, setAnimate] = useState(true);

//   useEffect(() => {
//     const fetchSlides = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/crousel/get");
//         const formattedSlides = res.data.map((item) => ({
//           title: item.title || "",
//           description: item.content || "",
//           bgImage: item.image || "",
//           action: item.action || "",
//           link: item.link || DEFAULT_APP_LINK,
//         }));
//         setSlides(formattedSlides);
//       } catch (error) {
//         console.error("Failed to fetch carousel data:", error);
//       }
//     };
//     fetchSlides();
//   }, []);

//   // Auto-slide
//   useEffect(() => {
//     if (slides.length < 2) return;
//     const interval = setInterval(() => {
//       setAnimate(true);
//       setCurrentSlide((prev) => prev + 1);
//     }, SLIDE_INTERVAL);
//     return () => clearInterval(interval);
//   }, [slides.length]);

//   // Clone par pahunche: animation khatam hone ke baad chupke se slide 1 par jump
//   useEffect(() => {
//     if (slides.length > 1 && currentSlide === slides.length) {
//       const t = setTimeout(() => {
//         setAnimate(false);
//         setCurrentSlide(0);
//       }, SLIDE_SPEED + 50);
//       return () => clearTimeout(t);
//     }
//   }, [currentSlide, slides.length]);

//   if (!slides.length) {
//     return <div className="text-center mt-10">Loading slides...</div>;
//   }

//   const allSlides = slides.length > 1 ? [...slides, slides[0]] : slides;
//   const activeDot = currentSlide % slides.length;

//   return (
//     <div className="relative w-full h-[85vh] overflow-hidden">
//       <div
//         className="flex h-full"
//         style={{
//           transform: `translateX(-${currentSlide * 100}%)`,
//           transition: animate
//             ? `transform ${SLIDE_SPEED}ms ease-in-out`
//             : "none",
//         }}
//       >
//         {allSlides.map((slide, index) => (
//           <div
//             key={index}
//             className="w-full flex-shrink-0 h-full bg-cover bg-center flex items-center"
//             style={{ backgroundImage: `url(${slide.bgImage})` }}
//           >
//             <div className="bg-black/20 w-full h-full flex items-center px-8 md:px-32">
//               <div className="w-full md:w-3/5 text-white">
//                 <h2 className="text-4xl md:text-6xl font-bold leading-tight">
//                   {slide.title}
//                 </h2>
//                 <p className="text-lg md:text-2xl mt-6">{slide.description}</p>
//                 <a
//                   href={slide.link}
//                   className="inline-block bg-[#ff8a00] text-white font-bold text-xl px-8 py-4 rounded-lg mt-8 hover:bg-orange-600 transition"
//                 >
//                   {slide.action || "Download App"}
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Dash indicators */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => {
//               setAnimate(true);
//               setCurrentSlide(index);
//             }}
//             aria-label={`Slide ${index + 1}`}
//             className={`h-1 w-24 rounded ${
//               activeDot === index ? "bg-orange-500" : "bg-white"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;




import React, { useState, useEffect } from "react";
import axios from "axios";

const DEFAULT_APP_LINK = "/register-chef";
const SLIDE_INTERVAL = 5000; // slide kitni der ruki rahe (ms)
const SLIDE_SPEED = 800;     // scroll speed (ms): badhao = slow, ghatao = tez

const Carousel = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await axios.get("http://localhost:8000/crousel/get");
        const formattedSlides = res.data.map((item) => ({
          title: item.title || "",
          description: item.content || "",
          bgImage: item.image || "",
          action: item.action || "",
          link: item.link || DEFAULT_APP_LINK,
        }));
        setSlides(formattedSlides);
      } catch (error) {
        console.error("Failed to fetch carousel data:", error);
      }
    };
    fetchSlides();
  }, []);

  // Auto-slide
  useEffect(() => {
    if (slides.length < 2) return;
    const interval = setInterval(() => {
      setAnimate(true);
      setCurrentSlide((prev) => prev + 1);
    }, SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, [slides.length]);

  // Clone par pahunche: animation khatam hone ke baad chupke se slide 1 par jump
  useEffect(() => {
    if (slides.length > 1 && currentSlide === slides.length) {
      const t = setTimeout(() => {
        setAnimate(false);
        setCurrentSlide(0);
      }, SLIDE_SPEED + 50);
      return () => clearTimeout(t);
    }
  }, [currentSlide, slides.length]);

  if (!slides.length) {
    return <div className="text-center mt-10">Loading slides...</div>;
  }

  const allSlides = slides.length > 1 ? [...slides, slides[0]] : slides;
  const activeDot = currentSlide % slides.length;

  return (
    <div className="relative w-full h-[85vh] overflow-hidden">
      <div
        className="flex h-full"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
          transition: animate
            ? `transform ${SLIDE_SPEED}ms ease-in-out`
            : "none",
        }}
      >
        {allSlides.map((slide, index) => (
          <div
            key={index}
            className="w-full flex-shrink-0 h-full bg-cover bg-center flex items-center"
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          >
            <div className="bg-black/20 w-full h-full flex items-center px-8 md:px-32">
              <div className="w-full md:w-3/5 text-white">
                <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-2xl mt-6">{slide.description}</p>
                <a
                  href={slide.link}
                  className="inline-block bg-[#ff8a00] text-white font-bold text-xl px-8 py-4 rounded-lg mt-8 hover:bg-orange-600 transition"
                >
                  {slide.action || "Download App"}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dash indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setAnimate(true);
              setCurrentSlide(index);
            }}
            aria-label={`Slide ${index + 1}`}
            className={`h-1 w-24 rounded ${
              activeDot === index ? "bg-orange-500" : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;