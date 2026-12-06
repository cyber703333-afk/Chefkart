// import React from 'react';

// const Contacts = () => {
//   return (
//     <div>
//       <section className="text-gray-600 body-font relative">
//         <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
//           {/* Map/Image Section */}
//           <div className="lg:w-2/3 md:w-1/2 w-full bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">
//             <img 
//               className="absolute inset-0 w-full h-full object-cover object-center"
//               src="https://thechefkart.com/_next/image?url=https%3A%2F%2Fchefkart-strapi-media.s3.ap-south-1.amazonaws.com%2Fi_Stock_495494292_1_6e708dc61d_37ec0073ce.webp&w=1920&q=75" 
//               alt="Map of İzmir" 
//             />
//           </div>

//           {/* Form Section */}
//           <div className="lg:w-1/3 md:w-1/2 w-full bg-white flex flex-col md:ml-auto md:py-8 mt-8 md:mt-0">
//             <h2 className="text-gray-900 mb-1 text-3xl font-medium title-font text-center">
//               Operating in Gurgaon!
//             </h2>

//             {/* Name Input */}
//             <div className="relative mb-4">
//               <label htmlFor="name" className="leading-7 text-sm text-gray-600">Name</label>
//               <input 
//                 type="text" 
//                 id="name" 
//                 name="name"
//                 className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 
//                 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8
//                 transition-colors duration-200 ease-in-out"
//               />
//             </div>

//             {/* Email Input */}
//             <div className="relative mb-4">
//               <label htmlFor="email" className="leading-7 text-sm text-gray-600">Email</label>
//               <input 
//                 type="email" 
//                 id="email" 
//                 name="email"
//                 className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 
//                 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8
//                 transition-colors duration-200 ease-in-out"
//               />
//             </div>

//             {/* City Input */}
//             <div className="relative mb-4">
//               <label htmlFor="city" className="leading-7 text-sm text-gray-600">City</label>
//               <input 
//                 type="text" 
//                 id="city" 
//                 name="city"
//                 className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 
//                 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8
//                 transition-colors duration-200 ease-in-out"
//               />
//             </div>

//             {/* Phone Input */}
//             <div className="relative mb-4">
//               <label htmlFor="phone" className="leading-7 text-sm text-gray-600">Phone</label>
//               <input 
//                 type="number" 
//                 id="phone" 
//                 name="phone" 
//                 placeholder="91+" 
//                 className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 
//                 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 leading-8
//                 transition-colors duration-200 ease-in-out"
//               />
//             </div>

//             {/* Message Input */}
//             <div className="relative mb-4">
//               <label htmlFor="message" className="leading-7 text-sm text-gray-600">Message</label>
//               <textarea 
//                 id="message" 
//                 name="message"
//                 className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 
//                 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 
//                 resize-none leading-6 transition-colors duration-200 ease-in-out h-32"
//               ></textarea>
//             </div>

//             {/* Submit Button */}
//             <button 
//               className="text-white bg-orange-500 border-0 py-2 px-6 focus:outline-none 
//               hover:bg-orange-600 rounded text-lg transition-colors duration-300">
//               Submit
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Contacts;





// import React from "react";

// const inputClass =
//   "w-full bg-white rounded border border-gray-300 focus:border-orange-500 " +
//   "focus:ring-2 focus:ring-orange-200 text-base outline-none text-gray-700 " +
//   "py-2 px-3 leading-8 transition-colors duration-200 ease-in-out";

// const Contacts = () => {
//   return (
//     <div>
//       <section className="text-gray-600 body-font relative">
//         <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
//           {/* Image Section */}
//           <div className="lg:w-2/3 md:w-1/2 w-full bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative min-h-[300px]">
//             <img
//               className="absolute inset-0 w-full h-full object-cover object-center"
//               src="/image.png"
//               alt="ChefKart Gurgaon"
//             />
//           </div>

//           {/* Form Section */}
//           <div className="lg:w-1/3 md:w-1/2 w-full bg-white flex flex-col md:ml-auto md:py-8 mt-8 md:mt-0">
//             <h2 className="text-gray-900 mb-1 text-3xl font-medium title-font text-center">
//               Operating in Gurgaon!
//             </h2>

//             <div className="relative mb-4">
//               <label htmlFor="name" className="leading-7 text-sm text-gray-600">Name</label>
//               <input type="text" id="name" name="name" className={inputClass} />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="email" className="leading-7 text-sm text-gray-600">Email</label>
//               <input type="email" id="email" name="email" className={inputClass} />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="city" className="leading-7 text-sm text-gray-600">City</label>
//               <input type="text" id="city" name="city" className={inputClass} />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="phone" className="leading-7 text-sm text-gray-600">Phone</label>
//               <input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 placeholder="+91"
//                 className={inputClass}
//               />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="message" className="leading-7 text-sm text-gray-600">Message</label>
//               <textarea
//                 id="message"
//                 name="message"
//                 className={inputClass + " resize-none leading-6 h-32"}
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="text-white bg-orange-500 border-0 py-2 px-6 focus:outline-none hover:bg-orange-600 rounded text-lg transition-colors duration-300"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Contacts;





// import React from "react";

// const inputClass =
//   "w-full bg-white rounded border border-gray-300 focus:border-orange-500 " +
//   "focus:ring-2 focus:ring-orange-200 text-base outline-none text-gray-700 " +
//   "py-3 px-4 transition-colors duration-200 ease-in-out";

// const Contacts = () => {
//   return (
//     <div>
//       <section className="text-gray-600 body-font relative">
//         <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
//           {/* Image Section */}
//           <div className="lg:w-1/2 md:w-1/2 w-full bg-gray-300 overflow-hidden sm:mr-10 relative min-h-[400px]">
//             <img
//               className="absolute inset-0 w-full h-full object-cover object-center"
//               src="/about-form.jpg"
//               alt="ChefKart Gurgaon"
//             />
//           </div>

//           {/* Form Section */}
//           <div className="lg:w-1/2 md:w-1/2 w-full bg-white flex flex-col md:ml-auto md:py-8 mt-8 md:mt-0">
//             <h2 className="text-gray-900 mb-6 text-4xl font-semibold title-font">
//               Operating in Gurgaon!
//             </h2>

//             <div className="relative mb-4">
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 placeholder="Name"
//                 className={inputClass}
//               />
//             </div>

//             <div className="relative mb-4">
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 placeholder="Email"
//                 className={inputClass}
//               />
//             </div>

//             <div className="relative mb-4">
//               <select
//                 id="city"
//                 name="city"
//                 defaultValue=""
//                 className={inputClass + " py-4"}
//               >
//                 <option value="" disabled>
//                   City
//                 </option>
//                 <option value="Gurgaon">Gurgaon</option>
//                 <option value="Delhi">Delhi</option>
//                 <option value="Noida">Noida</option>
//                 <option value="Mumbai">Mumbai</option>
//                 <option value="Bangalore">Bangalore</option>
//               </select>
//             </div>

//             <div className="relative mb-4 flex items-center border border-gray-300 rounded focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200">
//               <span className="pl-4 pr-2 text-gray-500 whitespace-nowrap">
//                 🇮🇳 +91
//               </span>
//               <input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 placeholder="Mobile"
//                 className="w-full bg-transparent outline-none text-gray-700 py-3 px-3"
//               />
//             </div>

//             <div className="relative mb-4">
//               <textarea
//                 id="message"
//                 name="message"
//                 placeholder="Message..."
//                 className={inputClass + " resize-none h-24"}
//               ></textarea>
//             </div>

//             <label className="flex items-center gap-3 mb-8 text-gray-700">
//               <input type="checkbox" className="w-5 h-5" />
//               <span>I agree to Chefkart’s terms of service &amp; Privacy Policy</span>
//             </label>

//             <button
//               type="submit"
//               className="text-white bg-orange-500 border-0 py-4 px-6 focus:outline-none hover:bg-orange-600 rounded text-xl font-bold transition-colors duration-300"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Contacts;




import React, { useState } from "react";
import axios from "axios";

const inputClass =
  "w-full bg-white rounded border border-gray-300 focus:border-orange-500 " +
  "focus:ring-2 focus:ring-orange-200 text-base outline-none text-gray-700 " +
  "py-3 px-4 transition-colors duration-200 ease-in-out";

const initialForm = {
  name: "",
  email: "",
  city: "",
  phone: "",
  message: "",
  agreed: false,
};

const Contacts = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.city || !form.phone) {
      return alert("Please fill all required fields");
    }
    if (!form.agreed) {
      return alert("Please accept the terms & Privacy Policy");
    }

    try {
      setLoading(true);
      // URL apne backend ke hisaab se badalna
      // await axios.post("http://localhost:5000/api/contact", {
      // await axios.post("http://localhost:8000/api/contact", {
      // await axios.post("http://localhost:8000/contact", {
      await axios.post("http://localhost:8000/contact/create", {
        name: form.name,
        email: form.email,
        city: form.city,
        phone: form.phone,
        message: form.message,
      });
      alert("Thank you! We will contact you soon.");
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="text-gray-600 body-font relative">
        <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
          {/* Image Section */}
          <div className="lg:w-1/2 md:w-1/2 w-full bg-gray-300 overflow-hidden sm:mr-10 relative min-h-[400px]">
            <img
              className="absolute inset-0 w-full h-full object-cover object-center"
              src="/about-form.jpg"
              alt="ChefKart Gurgaon"
            />
          </div>

          {/* Form Section */}
          <form
            onSubmit={handleSubmit}
            className="lg:w-1/2 md:w-1/2 w-full bg-white flex flex-col md:ml-auto md:py-8 mt-8 md:mt-0"
          >
            <h2 className="text-gray-900 mb-6 text-4xl font-semibold title-font">
              Operating in Gurgaon!
            </h2>

            <div className="relative mb-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="relative mb-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="relative mb-4">
              <select
                name="city"
                value={form.city}
                onChange={handleChange}
                className={inputClass + " py-4"}
              >
                <option value="" disabled>
                  City
                </option>
                <option value="Gurgaon">Gurgaon</option>
                <option value="Delhi">Delhi</option>
                <option value="Noida">Noida</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
              </select>
            </div>

            <div className="relative mb-4 flex items-center border border-gray-300 rounded focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200">
              <span className="pl-4 pr-2 text-gray-500 whitespace-nowrap">
                🇮🇳 +91
              </span>
              <input
                type="tel"
                name="phone"
                placeholder="Mobile"
                value={form.phone}
                onChange={handleChange}
                className="w-full bg-transparent outline-none text-gray-700 py-3 px-3"
              />
            </div>

            <div className="relative mb-4">
              <textarea
                name="message"
                placeholder="Message..."
                value={form.message}
                onChange={handleChange}
                className={inputClass + " resize-none h-24"}
              ></textarea>
            </div>

            <label className="flex items-center gap-3 mb-8 text-gray-700">
              <input
                type="checkbox"
                name="agreed"
                checked={form.agreed}
                onChange={handleChange}
                className="w-5 h-5"
              />
              <span>I agree to Chefkart’s terms of service &amp; Privacy Policy</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="text-white bg-orange-500 border-0 py-4 px-6 focus:outline-none hover:bg-orange-600 rounded text-xl font-bold transition-colors duration-300 disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contacts;