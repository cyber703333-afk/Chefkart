// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const Cater = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     axios.get('http://localhost:8000/join/get')
//       .then((res) => setData(res.data))
//       .catch((err) => console.error('Error fetching data:', err));
//   }, []);

//   return (
//     <div>
//       <section className="text-gray-600 body-font">
//         <h1 className="text-center text-black mt-10 text-5xl font-bold">ChefKart से क्यूँ जुड़ें?</h1>
//         <div className="container px-5 py-24 mx-auto">
//           <div className="flex flex-wrap -m-4">
//             {data.map((item, key) => (
//               <div key={item._id} className="p-4 md:w-1/3">
//                 <div className="h-full rounded-lg overflow-hidden">
//                   <img
//                     className="lg:h-48 md:h-36 w-full object-cover object-center"
//                     src={item.image}
//                     alt={item.title}
//                   />
//                   <div className="p-6">
//                     <h1 className="title-font font-bold text-gray-900 text-3xl text-center mb-3">
//                       {item.title}
//                     </h1>
//                     <p className="leading-relaxed mb-3 text-center font-bold text-black">
//                       {item.content}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Cater;



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Cater = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8000/join/get")
//       .then((res) => setData(res.data?.data || res.data))
//       .catch((err) => console.error("Error fetching data:", err));
//   }, []);

//   return (
//     <section className="w-full overflow-hidden py-16">
//       <h1 className="text-center text-black text-4xl md:text-5xl font-bold mb-16">
//         ChefKart से क्यूँ जुड़ें?
//       </h1>

//       <div className="max-w-[1500px] mx-auto px-6 md:px-[130px] grid grid-cols-1 md:grid-cols-3 gap-10">
//         {Array.isArray(data) &&
//           data.map((item) => (
//             <div key={item._id} className="text-center">
//               <img
//                 className="w-full aspect-[4/3] object-cover object-center"
//                 src={item.image}
//                 alt={item.title}
//               />
//               <h2 className="text-2xl md:text-3xl font-bold text-black mt-6">
//                 {item.title}
//               </h2>
//               <p className="text-lg md:text-xl text-gray-700 mt-3 leading-snug">
//                 {item.content}
//               </p>
//             </div>
//           ))}
//       </div>
//     </section>
//   );
// };

// export default Cater;





// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const images = ["/why-join-1.jpg", "/why-join-2.jpg", "/why-join-3.jpg"];

// const fallback = [
//   {
//     _id: "1",
//     title: "नियमित पैसे",
//     content: "अपनी दैनिक कमाई के पैसे नियमित रूप से उसी दिन पाएँ।",
//   },
//   {
//     _id: "2",
//     title: "सम्मान से काम",
//     content: "समाज में एक पेशेवर कुक के रूप में सम्मान और पहचान प्राप्त करें।",
//   },
//   {
//     _id: "3",
//     title: "ट्रेनिंग एवं सहायता",
//     content:
//       "हमारे शेफ़ से ट्रेनिंग में नए पकवान बनाना सीखें। किसी भी समस्या में तुरंत सहायता पाएँ।",
//   },
// ];

// const Cater = () => {
//   const [data, setData] = useState(fallback);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8000/join/get")
//       .then((res) => {
//         const list = res.data?.data || res.data;
//         if (Array.isArray(list) && list.length > 0) setData(list.slice(0, 3));
//       })
//       .catch((err) => console.error("Error fetching data:", err));
//   }, []);

//   return (
//     <section className="w-full overflow-hidden py-16">
//       <h1 className="text-center text-black text-4xl md:text-5xl font-bold mb-16">
//         ChefKart से क्यूँ जुड़ें?
//       </h1>

//       <div className="max-w-[1500px] mx-auto px-6 md:px-[130px] grid grid-cols-1 md:grid-cols-3 gap-10">
//         {data.map((item, i) => (
//           <div key={item._id || i} className="text-center">
//             <img
//               className="w-full aspect-[4/3] object-cover object-center bg-gray-100"
//               src={images[i]}
//               alt={item.title}
//             />
//             <h2 className="text-2xl md:text-3xl font-bold text-black mt-6">
//               {item.title}
//             </h2>
//             <p className="text-lg md:text-xl text-gray-700 mt-3 leading-snug">
//               {item.content}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Cater;




import React from "react";

const items = [
  {
    id: 1,
    title: "नियमित पैसे",
    content: "अपनी दैनिक कमाई के पैसे नियमित रूप से उसी दिन पाएँ।",
    image: "/why-join-1.jpg",
  },
  {
    id: 2,
    title: "सम्मान से काम",
    content: "समाज में एक पेशेवर कुक के रूप में सम्मान और पहचान प्राप्त करें।",
    image: "/why-join-2.jpg",
  },
  {
    id: 3,
    title: "ट्रेनिंग एवं सहायता",
    content:
      "हमारे शेफ़ से ट्रेनिंग में नए पकवान बनाना सीखें। किसी भी समस्या में तुरंत सहायता पाएँ।",
    image: "/why-join-3.jpg",
  },
];

const Cater = () => {
  return (
    <section className="w-full overflow-hidden py-16">
      <h1 className="text-center text-black text-4xl md:text-5xl font-bold mb-16">
        ChefKart से क्यूँ जुड़ें?
      </h1>

      <div className="max-w-[1500px] mx-auto px-6 md:px-[130px] grid grid-cols-1 md:grid-cols-3 gap-10">
        {items.map((item) => (
          <div key={item.id} className="text-center">
            <img
              className="w-full aspect-[4/3] object-cover object-center bg-gray-100"
              src={item.image}
              alt={item.title}
            />
            <h2 className="text-2xl md:text-3xl font-bold text-black mt-6">
              {item.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mt-3 leading-snug">
              {item.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cater;