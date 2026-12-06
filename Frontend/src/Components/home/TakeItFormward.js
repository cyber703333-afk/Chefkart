// import React from "react";

// const TakeItForward = () => {
//   return (
//     <section className="bg-white py-16">
//       <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10 px-5">
//         {/* Video Section */}
//         <div className="w-full lg:w-1/2 flex justify-center">
//           <video
//             src="https://chefkart-strapi-media.s3.ap-south-1.amazonaws.com/mobile_video_be902dfffb.mp4?updated_at=2024-01-16T05:07:06.659Z" // Replace this with the actual video link
//             controls
//             className="h-96 w-52 rounded-lg shadow-md"
//           ></video>
//         </div>

//         {/* Content Section */}
//         <div className="w-full lg:w-1/2 text-center lg:text-left">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             Let's take it forward
//           </h2>
//           <p className="text-gray-600 text-lg mb-6">
//             This is as easy as it gets! Good cooks are just a click away. <br />
//             Download the App and get started.
//           </p>
//           <div className="flex justify-center lg:justify-start gap-4">
//             {/* App Store Button */}
//             <a
//               href="#"
//               className="bg-black text-white py-3 px-6 rounded-lg flex items-center shadow-md hover:bg-gray-800"
//             >
//               <img
//                 src="https://th.bing.com/th/id/OIP.todzFiCdppVXoPnT0HgwdAHaEK?rs=1&pid=ImgDetMain" // Replace with the actual App Store logo
//                 alt="App Store"
//                 className="w-6 h-6 mr-2"
//               />
//               App Store
//             </a>

//             {/* Google Play Button */}
//             <a
//               href="#"
//               className="bg-black text-white py-3 px-6 rounded-lg flex items-center shadow-md hover:bg-gray-800"
//             >
//               <img
//                 src="https://th.bing.com/th/id/OIP.Gu1NStDpNVmWisgSKKBzewHaEK?rs=1&pid=ImgDetMain" // Replace with the actual Google Play logo
//                 alt="Google Play"
//                 className="w-6 h-6 mr-2"
//               />
//               Google Play
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TakeItForward;



// import React from "react";

// // Video: apni mp4 Frontend/public/mobile_video.mp4 naam se rakho
// const VIDEO = "/mobile_video.mp4";

// const TakeItForward = () => {
//   return (
//     <section className="bg-white py-16">
//       <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10 px-5">
//         {/* Video Section */}
//         <div className="w-full lg:w-1/2 flex justify-center">
//           <video
//             src={VIDEO}
//             controls
//             className="h-96 w-52 rounded-lg shadow-md"
//           ></video>
//         </div>

//         {/* Content Section */}
//         <div className="w-full lg:w-1/2 text-center lg:text-left">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             Let's take it forward
//           </h2>
//           <p className="text-gray-600 text-lg mb-6">
//             This is as easy as it gets! Good cooks are just a click away. <br />
//             Download the App and get started.
//           </p>
//           <div className="flex justify-center lg:justify-start gap-4">
//             {/* App Store Button */}
//             <a
//               href="#"
//               className="bg-black text-white py-3 px-6 rounded-lg flex items-center shadow-md hover:bg-gray-800"
//             >
//               <img
//                 src="https://th.bing.com/th/id/OIP.todzFiCdppVXoPnT0HgwdAHaEK?rs=1&pid=ImgDetMain"
//                 alt="App Store"
//                 className="w-6 h-6 mr-2"
//               />
//               App Store
//             </a>

//             {/* Google Play Button */}
//             <a
//               href="#"
//               className="bg-black text-white py-3 px-6 rounded-lg flex items-center shadow-md hover:bg-gray-800"
//             >
//               <img
//                 src="https://th.bing.com/th/id/OIP.Gu1NStDpNVmWisgSKKBzewHaEK?rs=1&pid=ImgDetMain"
//                 alt="Google Play"
//                 className="w-6 h-6 mr-2"
//               />
//               Google Play
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TakeItForward;




// import React from "react";
// import { FaApple, FaGooglePlay } from "react-icons/fa";

// // Video: apni mp4 Frontend/public/mobile_video.mp4 naam se rakho
// const VIDEO = "/mobile_video.mp4";

// const TakeItForward = () => {
//   return (
//     <section className="bg-[#f9f9f9] py-16">
//       <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10 px-5">
//         {/* Video Section: phone ke frame ke andar, automatic chalegi */}
//         <div className="w-full lg:w-1/2 flex justify-center">
//           <div className="relative w-[280px] h-[580px] rounded-[3rem] border-[10px] border-black bg-black shadow-2xl overflow-hidden">
//             {/* Phone ka upar wala black pill (dynamic island) */}
//             <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10" />

//             <video
//               src={VIDEO}
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="w-full h-full object-cover rounded-[2.2rem]"
//             />

//             {/* Neeche ki home bar */}
//             <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-black rounded-full z-10" />
//           </div>
//         </div>

//         {/* Content Section */}
//         <div className="w-full lg:w-1/2 text-center lg:text-left">
//           <h2 className="text-4xl md:text-6xl font-bold text-black mb-8">
//             Let's take it forward
//           </h2>

//           <div className="border-l-4 border-green-700 pl-6 mb-8 text-left max-w-xl mx-auto lg:mx-0">
//             <p className="text-xl md:text-2xl text-gray-900 mb-8">
//               This is as easy as it gets! Good cooks are just a click away.
//             </p>
//             <p className="text-xl text-gray-700">
//               Download the App and get started.
//             </p>
//           </div>

//           <div className="flex justify-center lg:justify-start gap-4">
//             {/* App Store Button */}
//             <a
//               href="#"
//               className="bg-black text-white py-3 px-6 rounded-xl flex items-center gap-2 text-lg shadow-md hover:bg-gray-800"
//             >
//               <FaApple className="text-2xl" />
//               App Store
//             </a>

//             {/* Google Play Button */}
//             <a
//               href="#"
//               className="bg-gray-100 text-gray-600 py-3 px-6 rounded-xl flex items-center gap-2 text-lg shadow-md hover:bg-gray-200"
//             >
//               <FaGooglePlay className="text-2xl text-green-600" />
//               Google Play
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TakeItForward;




import React, { useState, useEffect } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";

// Video: apni mp4 Frontend/public/mobile_video.mp4 naam se rakho
const VIDEO = "/mobile_video.mp4";

// 👇 YAHAN APNE APP KE ASLI LINKS DAALO (QR inhi links se apne aap ban jayega)
const APP_STORE_URL = "https://apps.apple.com/in/app/YOUR-APP-NAME/idXXXXXXXXX";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=YOUR.APP.ID";

// QR banane ke liye free service (koi npm install nahi). 500 = QR ka size (pixel)
const qrImage = (url) =>
  `https://api.qrserver.com/v1/create-qr-code/?size=500x500&margin=0&data=${encodeURIComponent(url)}`;

// Har store ka apna link, naam aur QR
const STORES = {
  ios: { name: "App Store", url: APP_STORE_URL },
  android: { name: "Google Play", url: PLAY_STORE_URL },
};

/* ================= QR Popup (isi file me) ================= */
const DownloadAppModal = ({ store, onClose }) => {
  const open = Boolean(store);

  // Esc dabane par band + modal khula ho to page scroll band
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const { name, url } = STORES[store];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[576px] bg-white rounded-2xl shadow-2xl px-8 pt-24 pb-20 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close (X) */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-700"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="5" y1="5" x2="19" y2="19" />
            <line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        </button>

        {/* QR (us store ke link ka) */}
        <img
          src={qrImage(url)}
          alt={`${name} QR code`}
          className="mx-auto w-[250px] h-[250px] object-contain"
        />

        <h2 className="mt-10 text-4xl font-bold text-gray-900">Download App</h2>
        <p className="mt-4 text-[28px] leading-snug text-gray-600 font-light">
          Scan the QR Code for a seamless experience
        </p>
      </div>
    </div>
  );
};

/* ================= Main Section ================= */
const TakeItForward = () => {
  const [store, setStore] = useState(null); // null | "ios" | "android"

  // Button par click: page # par na jaye, us store ka QR popup khule
  const openQR = (type) => (e) => {
    e.preventDefault();
    setStore(type);
  };

  return (
    <section className="bg-[#f9f9f9] py-16">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10 px-5">
        {/* Video Section: phone ke frame ke andar, automatic chalegi */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-[280px] h-[580px] rounded-[3rem] border-[10px] border-black bg-black shadow-2xl overflow-hidden">
            {/* Phone ka upar wala black pill (dynamic island) */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10" />

            <video
              src={VIDEO}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover rounded-[2.2rem]"
            />

            {/* Neeche ki home bar */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-black rounded-full z-10" />
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-8">
            Let's take it forward
          </h2>

          <div className="border-l-4 border-green-700 pl-6 mb-8 text-left max-w-xl mx-auto lg:mx-0">
            <p className="text-xl md:text-2xl text-gray-900 mb-8">
              This is as easy as it gets! Good cooks are just a click away.
            </p>
            <p className="text-xl text-gray-700">
              Download the App and get started.
            </p>
          </div>

          <div className="flex justify-center lg:justify-start gap-4">
            {/* App Store Button -> App Store ka QR */}
            <a
              href="#"
              onClick={openQR("ios")}
              className="bg-black text-white py-3 px-6 rounded-xl flex items-center gap-2 text-lg shadow-md hover:bg-gray-800 cursor-pointer"
            >
              <FaApple className="text-2xl" />
              App Store
            </a>

            {/* Google Play Button -> Google Play ka QR */}
            <a
              href="#"
              onClick={openQR("android")}
              className="bg-gray-100 text-gray-600 py-3 px-6 rounded-xl flex items-center gap-2 text-lg shadow-md hover:bg-gray-200 cursor-pointer"
            >
              <FaGooglePlay className="text-2xl text-green-600" />
              Google Play
            </a>
          </div>
        </div>
      </div>

      {/* QR popup: jis button par click hua uska QR dikhega */}
      <DownloadAppModal store={store} onClose={() => setStore(null)} />
    </section>
  );
};

export default TakeItForward;