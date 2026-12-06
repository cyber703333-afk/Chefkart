// import React from "react";
// import Slider from "react-slick";

// export default function SimpleSlider() {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 2, // Show 2 slides at a time
//     slidesToScroll: 2, // Scroll 2 slides at a time
//     responsive: [
//       {
//         breakpoint: 768, // Mobile devices
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="p-5">
//       <h1 className="text-5xl text-center mt-5 font-bold">एक प्रमुख पहल</h1>

//       <Slider {...settings}>
//         <div>
//           <img src="slider1.png" alt="Slide 1" className="w-full" />
//         </div>
//         <div>
//           <img src="slider2.png" alt="Slide 2" className="w-full" />
//         </div>
//         <div>
//           <img src="slider3.png" alt="Slide 3" className="w-full" />
//         </div>
//         <div>
//           <img src="slider4.png" alt="Slide 4" className="w-full" />
//         </div>
//       </Slider>
//     </div>
//   );
// }



// import React from "react";
// import Slider from "react-slick";

// export default function SimpleSlider() {
//   const settings = {
//     dots: false,
//     arrows: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   };

//   const images = ["/slider1.png", "/slider2.png", "/slider3.png", "/slider4.png"];

//   return (
//     <div className="p-5 overflow-hidden">
//       <h1 className="text-5xl text-center mt-5 mb-8 font-bold">एक प्रमुख पहल</h1>

//       <div className="max-w-[1500px] mx-auto px-10">
//         <Slider {...settings}>
//           {images.map((src, i) => (
//             <div key={i}>
//               <img
//                 src={src}
//                 alt={`Slide ${i + 1}`}
//                 className="w-full max-h-[500px] object-contain mx-auto"
//               />
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";

// // logo: public/ ki file ka exact naam likho
// const slides = [
//   {
//     text: "ChefKart स्किल इंडिया के साथ जुड़कर अपने कुक्स को ट्रेनिंग दिलवाती है जिसके पूरे होते ही कुक्स को सर्टिफिकेट दिया जाता है।",
//     logo: "/skill-india.png",
//   },
//   {
//     text: "THSC राष्ट्रीय व्यावसायिक मानक-आधारित ट्रेनिंग देने में गुणवत्ता को बनाए रखने के लिए समर्पित है। ChefKart से जुड़े कुक्स अपने कौशल को बढ़ाने में इसका लाभ उठा सकते हैं।",
//     logo: "/slider2.png",
//   },
//   {
//     text: "NCVET व्यावसायिक ट्रेनिंग में लगी संस्थाओं के कामकाज को छोटे और लम्बे समय के लिए नियंत्रित करती है और ऐसी संस्थाओं के कामकाज के लिए न्यूनतम मानक स्थापित करती है।",
//     logo: "/slider3.png",
//   },
// ];

// export default function SimpleSlider() {
//   const [current, setCurrent] = useState(0);

//   const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
//   const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

//   useEffect(() => {
//     const t = setInterval(() => {
//       setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
//     }, 5000);
//     return () => clearInterval(t);
//   }, [current]);

//   return (
//     <section className="w-full overflow-hidden py-12">
//       <h1 className="text-center text-4xl md:text-5xl font-bold text-black mb-10">
//         एक प्रमुख पहल
//       </h1>

//       <div className="relative max-w-[1670px] mx-auto px-4 md:px-[130px]">
//         <div className="overflow-hidden rounded-[40px] bg-[#f9f9f9]">
//           <div
//             className="flex"
//             style={{
//               transform: `translateX(-${current * 100}%)`,
//               transition: "transform 600ms ease-in-out",
//             }}
//           >
//             {slides.map((s, i) => (
//               <div
//                 key={i}
//                 className="w-full flex-shrink-0 px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-8 min-h-[400px] md:min-h-[500px]"
//               >
//                 <div className="md:w-1/2 text-center">
//                   <p className="text-2xl md:text-4xl font-semibold text-black leading-snug">
//                     {s.text}
//                   </p>
//                 </div>

//                 <div className="md:w-[626px] w-full h-[280px] md:h-[404px] bg-white flex items-center justify-center p-6">
//                   <img
//                     src={s.logo}
//                     alt="partner logo"
//                     className="max-w-full max-h-full object-contain"
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <button
//           onClick={prev}
//           aria-label="Previous"
//           className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gray-500/80 hover:bg-gray-600 text-white text-3xl flex items-center justify-center"
//         >
//           &#8249;
//         </button>
//         <button
//           onClick={next}
//           aria-label="Next"
//           className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gray-500/80 hover:bg-gray-600 text-white text-3xl flex items-center justify-center"
//         >
//           &#8250;
//         </button>
//       </div>
//     </section>
//   );
// }



import React, { useState, useEffect } from "react";

const SLIDE_SPEED = 700;
const SLIDE_INTERVAL = 5000;

// logo: public/ ki LOGO-ONLY file ka naam
const slides = [
  {
    text: "ChefKart स्किल इंडिया के साथ जुड़कर अपने कुक्स को ट्रेनिंग दिलवाती है जिसके पूरे होते ही कुक्स को सर्टिफिकेट दिया जाता है।",
    logo: "/skill-india.png",
  },
  {
    text: "THSC राष्ट्रीय व्यावसायिक मानक-आधारित ट्रेनिंग देने में गुणवत्ता को बनाए रखने के लिए समर्पित है। ChefKart से जुड़े कुक्स अपने कौशल को बढ़ाने में इसका लाभ उठा सकते हैं।",
    logo: "/slider2.png",
  },
  {
    text: "NCVET व्यावसायिक ट्रेनिंग में लगी संस्थाओं के कामकाज को छोटे और लम्बे समय के लिए नियंत्रित करती है और ऐसी संस्थाओं के कामकाज के लिए न्यूनतम मानक स्थापित करती है।",
    logo: "/slider4.png",
  },
];

export default function SimpleSlider() {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(true);

  const n = slides.length;
  const allSlides = [...slides, slides[0]]; // end mein clone

  const next = () => {
    setAnimate(true);
    setCurrent((c) => (c >= n ? c : c + 1));
  };
  const prev = () => {
    if (current === 0) {
      // chupke se clone par jao, phir ek step peeche
      setAnimate(false);
      setCurrent(n);
      setTimeout(() => {
        setAnimate(true);
        setCurrent(n - 1);
      }, 50);
    } else {
      setAnimate(true);
      setCurrent((c) => c - 1);
    }
  };

  // Auto-slide
  useEffect(() => {
    const t = setInterval(() => {
      setAnimate(true);
      setCurrent((c) => (c >= n ? c : c + 1));
    }, SLIDE_INTERVAL);
    return () => clearInterval(t);
  }, [n]);

  // Clone par pahunche: animation ke baad chupke se slide 1 par jump
  useEffect(() => {
    if (current === n) {
      const t = setTimeout(() => {
        setAnimate(false);
        setCurrent(0);
      }, SLIDE_SPEED + 50);
      return () => clearTimeout(t);
    }
  }, [current, n]);

  return (
    <section className="w-full overflow-hidden py-12">
      <h1 className="text-center text-4xl md:text-5xl font-bold text-black mb-10">
        एक प्रमुख पहल
      </h1>

      <div className="relative max-w-[1670px] mx-auto px-4 md:px-[130px]">
        <div className="overflow-hidden rounded-[40px] bg-[#f9f9f9]">
          <div
            className="flex"
            style={{
              transform: `translateX(-${current * 100}%)`,
              transition: animate
                ? `transform ${SLIDE_SPEED}ms ease-in-out`
                : "none",
            }}
          >
            {allSlides.map((s, i) => (
              <div
                key={i}
                className="w-full flex-shrink-0 px-6 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-24 min-h-[400px] md:min-h-[500px]"
              >
                <div className="md:w-1/2 text-center">
                  <p className="text-xl md:text-3xl font-semibold text-black leading-relaxed">
                    {s.text}
                  </p>
                </div>

                <div className="md:w-[560px] w-full h-[260px] md:h-[380px] bg-white flex items-center justify-center p-6">
                  <img
                    src={s.logo}
                    alt="partner logo"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gray-500/80 hover:bg-gray-600 text-white text-3xl flex items-center justify-center"
        >
          &#8249;
        </button>
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gray-500/80 hover:bg-gray-600 text-white text-3xl flex items-center justify-center"
        >
          &#8250;
        </button>
      </div>
    </section>
  );
}