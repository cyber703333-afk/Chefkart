// import React from "react";

// const SkillIndiaSection = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container px-5 py-24 mx-auto text-center">
//         <div className="flex justify-center items-center gap-16 mb-8">
//           {/* Skill India Logo */}
//           <div className="flex flex-col items-center">
//             <img
//               src="https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FScreenshot_2023_07_10_at_4_52_1_658c10251b.png&w=256&q=75g"
//               alt="Skill India"
//               className="h-96  w-auto mb-4"
//             />
         
//           </div>
//           {/* THSC Logo */}
//           <div className="flex flex-col items-center">
//             <img
//               src="https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2FSkill_India_Preview_removebg_preview_1_03db4e9828.png&w=256&q=75"
//               alt="THSC Logo"
//               className="h-96 w-auto mb-4"
//             />
           
//           </div>
//         </div>
//         {/* Text Content */}
//         <h2 className="text-5xl font-bold text-gray-900 mb-2">
//           Proud Partner with Skill India
//         </h2>
//         <p className="text-gray-500 text-2xl font-bold">
//           All our professionals are certified by Govt. of India under Skill
//           India Mission
//         </p>
//       </div>
//     </section>
//   );
// };

// export default SkillIndiaSection;


// import React from "react";

// const S3 = "https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com";

// const logos = [
//   {
//     src: `${S3}/Screenshot_2023_07_10_at_4_52_1_658c10251b.png`,
//     alt: "Skill India",
//   },
//   {
//     src: `${S3}/Skill_India_Preview_removebg_preview_1_03db4e9828.png`,
//     alt: "THSC Logo",
//   },
// ];

// const SkillIndiaSection = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container px-5 py-24 mx-auto text-center">
//         <div className="flex flex-wrap justify-center items-center gap-16 mb-8">
//           {logos.map((logo) => (
//             <div key={logo.alt} className="flex flex-col items-center">
//               <img
//                 src={logo.src}
//                 alt={logo.alt}
//                 loading="lazy"
//                 className="h-48 md:h-96 w-auto max-w-full mb-4 object-contain"
//               />
//             </div>
//           ))}
//         </div>

//         <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
//           Proud Partner with Skill India
//         </h2>
//         <p className="text-gray-500 text-xl md:text-2xl font-bold">
//           All our professionals are certified by Govt. of India under Skill
//           India Mission
//         </p>
//       </div>
//     </section>
//   );
// };

// export default SkillIndiaSection;





// import React from "react";

// const logos = [
//   { src: "/images/skill-india.png", alt: "Skill India" },
//   { src: "/images/thsc.png", alt: "THSC Logo" },
// ];

// const SkillIndiaSection = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container px-5 py-24 mx-auto text-center">
//         <div className="flex flex-wrap justify-center items-center gap-16 mb-8">
//           {logos.map((logo) => (
//             <div key={logo.alt} className="flex flex-col items-center">
//               <img
//                 src={logo.src}
//                 alt={logo.alt}
//                 loading="lazy"
//                 className="h-48 md:h-96 w-auto max-w-full mb-4 object-contain"
//               />
//             </div>
//           ))}
//         </div>

//         <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
//           Proud Partner with Skill India
//         </h2>
//         <p className="text-gray-500 text-xl md:text-2xl font-bold">
//           All our professionals are certified by Govt. of India under Skill
//           India Mission
//         </p>
//       </div>
//     </section>
//   );
// };

// export default SkillIndiaSection;




// import React from "react";

// const logos = [
//   { src: "/skill-india.png", alt: "Skill India" }, // Yahoo se download karke public me rakho
//   { src: "/slider2.png", alt: "THSC Logo" },
//   { src: "/slider4.png", alt: "NCVET Logo" },
// ];

// const SkillIndiaSection = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container px-5 py-24 mx-auto text-center">
//         <div className="flex flex-wrap justify-center items-center gap-16 mb-8">
//           {logos.map((logo) => (
//             <div key={logo.alt} className="flex flex-col items-center">
//               <img
//                 src={logo.src}
//                 alt={logo.alt}
//                 loading="lazy"
//                 className="h-40 md:h-64 w-auto max-w-full mb-4 object-contain"
//               />
//             </div>
//           ))}
//         </div>

//         <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
//           Proud Partner with Skill India
//         </h2>
//         <p className="text-gray-500 text-xl md:text-2xl font-bold">
//           All our professionals are certified by Govt. of India under Skill
//           India Mission
//         </p>
//       </div>
//     </section>
//   );
// };

// export default SkillIndiaSection;







// ```javascript

// import React from "react";

// const logos = [
//   { src: "/skill-india.png", alt: "Skill India" },
//   { src: "/slider2.png", alt: "THSC Logo" },
//   // { src: "/slider4.png", alt: "NCVET Logo" },
// ];

// const SkillIndiaSection = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container px-5 py-24 mx-auto text-center">
//         <div className="flex flex-wrap justify-center items-center gap-16 mb-8">
//           {logos.map((logo) => (
//             <div key={logo.alt} className="flex flex-col items-center">
//               <img
//                 src={logo.src}
//                 alt={logo.alt}
//                 loading="lazy"
//                 className="h-40 md:h-64 w-auto max-w-full mb-4 object-contain"
//               />
//             </div>
//           ))}
//         </div>

//         <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
//           Proud Partner with Skill India
//         </h2>

//         {/* <p className="text-gray-500 text-xl md:text-2xl font-bold">
//           All our professionals are certified by Govt. of India under Skill
//           India Mission
//         </p> */}
//         <p className="text-gray-500 text-xl md:text-3xl font-semibold leading-relaxed max-w-6xl mx-auto">
//           ChefKart has partnered with the Skill India Mission to certify
//           home-chefs in professional cooking and hygiene standards, alongside
//           mandatory background verification for every chef.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default SkillIndiaSection;
//  isme chage krn hai 
// ```





import React from "react";

const logos = [
  { src: "/skill-india.png", alt: "Skill India" },
  { src: "/slider2.png", alt: "THSC Logo" },
];

const SkillIndiaSection = () => {
  return (
    <section className="bg-white text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto text-center">
        <div className="flex flex-wrap justify-center items-center gap-24 mb-8">
          {logos.map((logo) => (
            <div key={logo.alt} className="flex flex-col items-center">
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="h-40 md:h-56 w-auto max-w-full mb-4 object-contain bg-white"
              />
            </div>
          ))}
        </div>

        {/* <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
          Proud Partner with Skill India Mission
        </h2>

        <p className="text-gray-500 text-xl md:text-3xl font-semibold leading-relaxed max-w-6xl mx-auto">
          ChefKart has partnered with the Skill India Mission to certify
          home-chefs in professional cooking and hygiene standards, alongside
          mandatory background verification for every chef.
        </p> */}
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
          Proud Partner with Skill India Mission
        </h2>

        <p className="text-gray-500 text-base md:text-xl font-medium leading-relaxed max-w-4xl mx-auto">
          ChefKart has partnered with the Skill India Mission to certify
          home-chefs in professional cooking and hygiene standards, alongside
          mandatory background verification for every chef.
        </p>


      </div>
    </section>
  );
};

export default SkillIndiaSection;