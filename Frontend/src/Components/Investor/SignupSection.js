// import React from 'react';

// const SignupSection = () => {
//   return (
//     <section className="text-gray-600 body-font">
//       <div className="container px-5 py-24 mx-auto flex flex-wrap items-center">
//         {/* Left Content */}
//         <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//           <h1 className="title-font font-medium text-6xl text-gray-900">
//           Simplifying the <br/> way <span className='text-orange-400 font-bold text-center underline'> India</span> eats.
//           </h1>
          
//         </div>

//         {/* Signup Form */}
//         <div className="lg:w-2/6 md:w-1/2 bg-white rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0">
//           <h2 className="text-gray-900 font-medium title-font mb-5 text-3xl">Believe in our mission? We'd love to know you!</h2>
//           <div className="relative mb-4">
//             <label htmlFor="full-name" className="leading-7 text-sm text-gray-600">Full Name</label>
//             <input
//               type="text"
//               id="full-name"
//               name="full-name"
//               className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
//             />
//           </div>
//           <div className="relative mb-4">
//             <label htmlFor="email" className="leading-7 text-sm text-gray-600">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
//             />
//           </div>
//           <div className="relative mb-4">
//             <label htmlFor="city" className="leading-7 text-sm text-gray-600">City</label>
//             <input
//               type="City"
//               id="email"
//               name="email"
//               className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
//             />
//           </div>
//           <div className="relative mb-4">
//             <label htmlFor="city" className="leading-7 text-sm text-gray-600">Message</label>
//             <input
//               type="City"
//               id="email"
//               name="email"
//               className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
//             />
//           </div>
//           <button className="text-white bg-orange-500 border-0 py-2 px-8   rounded text-lg">
//             Submit
//           </button>
        
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SignupSection;




// import React, { useState } from 'react';

// const SignupSection = () => {
//   const [form, setForm] = useState({
//     name: '',
//     phone: '',
//     email: '',
//     city: '',
//     message: '',
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: yahan axios.post(...) lagana hai
//     console.log(form);
//   };

//   const inputClass =
//     'w-full border border-gray-300 rounded px-4 py-4 outline-none focus:border-orange-500';

//   return (
//     <section
//       className="relative min-h-[700px] bg-cover bg-center flex items-center"
//       style={{ backgroundImage: "url('/investor-hero.png')" }}
//     >
//       {/* dark overlay */}
//       <div className="absolute inset-0 bg-black/50"></div>

//       <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-10">
//         {/* Left text */}
//         <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight lg:w-1/2">
//           Simplifying the <br />
//           way{' '}
//           <span className="text-orange-500 underline decoration-orange-500">
//             India
//           </span>{' '}
//           eats.
//         </h1>

//         {/* Right form card */}
//         <div className="bg-white rounded-lg shadow-xl p-8 w-full lg:w-[48%]">
//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
//             Believe in our mission? We'd love to know you!
//           </h2>

//           <form className="space-y-4" onSubmit={handleSubmit}>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Name"
//               className={inputClass}
//               required
//             />

//             <div className="flex items-center border border-gray-300 rounded px-4 py-4 focus-within:border-orange-500">
//               <span className="text-gray-500 mr-3">🇮🇳 +91</span>
//               <input
//                 type="tel"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 placeholder="Mobile"
//                 className="w-full outline-none"
//                 required
//               />
//             </div>

//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Email"
//               className={inputClass}
//               required
//             />

//             <select
//               name="city"
//               value={form.city}
//               onChange={handleChange}
//               className={`${inputClass} ${form.city ? 'text-gray-900' : 'text-gray-500'}`}
//               required
//             >
//               <option value="" disabled>City</option>
//               <option>Delhi</option>
//               <option>Gurugram</option>
//               <option>Noida</option>
//               <option>Mumbai</option>
//               <option>Bengaluru</option>
//             </select>

//             <textarea
//               name="message"
//               value={form.message}
//               onChange={handleChange}
//               placeholder="Message..."
//               rows={3}
//               className={`${inputClass} resize-none`}
//             />

//             <button
//               type="submit"
//               className="w-full bg-[#ff8a00] text-white font-bold text-xl py-4 rounded hover:bg-orange-600"
//             >
//               Submit
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SignupSection;





// import React, { useState } from 'react';
// import axios from 'axios';

// const SignupSection = () => {
//   const [form, setForm] = useState({
//     name: '',
//     phone: '',
//     email: '',
//     city: '',
//     message: '',
//   });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await axios.post('http://localhost:8000/investorcontact/create', {
//         fullname: form.name,
//         phone: form.phone,
//         email: form.email,
//         city: form.city,
//         message: form.message,
//       });
//       alert('Thank you! We will contact you soon.');
//       setForm({ name: '', phone: '', email: '', city: '', message: '' });
//     } catch (err) {
//       alert(err.response?.data?.message || 'Something went wrong. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const inputClass =
//     'w-full border border-gray-300 rounded px-4 py-4 outline-none focus:border-orange-500';

//   return (
//     <section
//       className="relative min-h-[700px] bg-cover bg-center flex items-center"
//       style={{ backgroundImage: "url('/investor-form-bg.jpg')" }}
//     >
//       {/* dark overlay */}
//       <div className="absolute inset-0 bg-black/50"></div>

//       <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-10">
//         {/* Left text */}
//         <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight lg:w-1/2">
//           Simplifying the <br />
//           way{' '}
//           <span className="text-orange-500 underline decoration-orange-500">
//             India
//           </span>{' '}
//           eats.
//         </h1>

//         {/* Right form card */}
//         <div className="bg-white rounded-lg shadow-xl p-8 w-full lg:w-[48%]">
//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
//             Believe in our mission? We'd love to know you!
//           </h2>

//           <form className="space-y-4" onSubmit={handleSubmit}>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Name"
//               className={inputClass}
//               required
//             />

//             <div className="flex items-center border border-gray-300 rounded px-4 py-4 focus-within:border-orange-500">
//               <span className="text-gray-500 mr-3">🇮🇳 +91</span>
//               <input
//                 type="tel"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 placeholder="Mobile"
//                 className="w-full outline-none"
//                 required
//               />
//             </div>

//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Email"
//               className={inputClass}
//               required
//             />

//             <select
//               name="city"
//               value={form.city}
//               onChange={handleChange}
//               className={`${inputClass} ${form.city ? 'text-gray-900' : 'text-gray-500'}`}
//               required
//             >
//               <option value="" disabled>City</option>
//               <option>Delhi</option>
//               <option>Gurugram</option>
//               <option>Noida</option>
//               <option>Mumbai</option>
//               <option>Bengaluru</option>
//             </select>

//             <textarea
//               name="message"
//               value={form.message}
//               onChange={handleChange}
//               placeholder="Message..."
//               rows={3}
//               className={`${inputClass} resize-none`}
//             />

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-[#ff8a00] text-white font-bold text-xl py-4 rounded hover:bg-orange-600 disabled:opacity-60"
//             >
//               {loading ? 'Submitting...' : 'Submit'}
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SignupSection;




import React, { useState } from 'react';
import axios from 'axios';

const SignupSection = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/investContact/create', {
        fullname: form.name,
        phone: form.phone,
        email: form.email,
        city: form.city,
        message: form.message,
      });
      alert('Thank you! We will contact you soon.');
      setForm({ name: '', phone: '', email: '', city: '', message: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full border border-gray-300 rounded px-4 py-4 outline-none focus:border-orange-500';

  return (
    <section
      className="relative min-h-[700px] bg-cover bg-center flex items-center"
      style={{ backgroundImage: "url('/investor-form-bg.jpg')" }}
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left text */}
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight lg:w-1/2">
          Simplifying the <br />
          way{' '}
          <span className="text-orange-500 underline decoration-orange-500">
            India
          </span>{' '}
          eats.
        </h1>

        {/* Right form card */}
        <div className="bg-white rounded-lg shadow-xl p-8 w-full lg:w-[48%]">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
            Believe in our mission? We'd love to know you!
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className={inputClass}
              required
            />

            <div className="flex items-center border border-gray-300 rounded px-4 py-4 focus-within:border-orange-500">
              <span className="text-gray-500 mr-3">🇮🇳 +91</span>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Mobile"
                className="w-full outline-none"
                required
              />
            </div>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className={inputClass}
              required
            />

            <select
              name="city"
              value={form.city}
              onChange={handleChange}
              className={`${inputClass} ${form.city ? 'text-gray-900' : 'text-gray-500'}`}
              required
            >
              <option value="" disabled>City</option>
              <option>Delhi</option>
              <option>Gurugram</option>
              <option>Noida</option>
              <option>Mumbai</option>
              <option>Bengaluru</option>
            </select>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Message..."
              rows={3}
              className={`${inputClass} resize-none`}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#ff8a00] text-white font-bold text-xl py-4 rounded hover:bg-orange-600 disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SignupSection;