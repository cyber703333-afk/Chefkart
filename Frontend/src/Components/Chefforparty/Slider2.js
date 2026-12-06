// import React from "react";

// const Carousel2 = () => {

//   return (
//     <div className="relative w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center text-white  bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: 'url("https://awgprivatechefs.com/wp-content/uploads/2021/05/nsplsh_b86635b484d2489d8e1d23806a8409de-mv2.jpg")'
//         }}
        
//       >
//         {/* Text Section */}
//         <div className="w-full md:w-1/2 p-10 md:p-16 rounded-r-lg ml-4">
//           <h1 className="text-5xl  font-bold mt-3">Hire the Best Chef for Party<span className="text-orange-500 font-bold "><br/>In Delhi-NCR, Bangalore & Mumbai </span></h1>
//           <p className="text-3xl  mt-10">Experience the taste from around the world without leaving the coziness of home.</p>

//           <button className="bg-orange-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300">
//             Get Started
//           </button>
//         </div>
//       </div>

      
//     </div>
//   );
// };

// export default Carousel2;



// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Carousel2 = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="relative w-full h-screen">
//       {/* Slide */}
//       <div
//         className="w-full h-full flex items-center text-white bg-cover bg-center transition-all duration-500"
//         style={{
//           backgroundImage: 'url("https://awgprivatechefs.com/wp-content/uploads/2021/05/nsplsh_b86635b484d2489d8e1d23806a8409de-mv2.jpg")'
//         }}
//       >
//         {/* Text Section */}
//         <div className="w-full md:w-1/2 p-10 md:p-16 rounded-r-lg ml-4">
//           <h1 className="text-5xl font-bold mt-3">
//             Hire the Best Chef for Party
//             <span className="text-orange-500 font-bold">
//               <br />In Delhi-NCR, Bangalore & Mumbai
//             </span>
//           </h1>
//           <p className="text-3xl mt-10">
//             Experience the taste from around the world without leaving the coziness of home.
//           </p>

//           <button
//             onClick={() => navigate("/party/details")}
//             className="bg-orange-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300"
//           >
//             Get Started
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Carousel2;







import React, { useState } from "react";

// Dropdown arrow ke saath select (original jaisa)
const Select = ({ value, onChange, placeholder, children }) => (
  <div className="relative mt-3">
    <select
      value={value}
      onChange={onChange}
      className="w-full appearance-none border border-gray-400 rounded-lg px-5 py-4 font-bold text-[17px] text-gray-900 bg-white focus:outline-none focus:border-orange-500"
    >
      <option value="">{placeholder}</option>
      {children}
    </select>
    <svg
      className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </div>
);

const Carousel2 = () => {
  // Kal se agle 7 din
  const dates = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });

  const [showBooking, setShowBooking] = useState(false);
  const [date, setDate] = useState(dates[0].toDateString()); // pehli date default selected
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("");
  const [items, setItems] = useState("");

  const isValid = date && time && people && items;

  return (
    <div className="relative w-full h-screen">
      {/* Slide */}
      <div
        className="w-full h-full flex items-center text-white bg-cover bg-center transition-all duration-500"
        style={{
          backgroundImage: 'url("https://awgprivatechefs.com/wp-content/uploads/2021/05/nsplsh_b86635b484d2489d8e1d23806a8409de-mv2.jpg")'
        }}
      >
        {/* Text Section */}
        <div className="w-full md:w-1/2 p-10 md:p-16 rounded-r-lg ml-4">
          <h1 className="text-5xl font-bold mt-3">
            Hire the Best Chef for Party
            <span className="text-orange-500 font-bold">
              <br />In Delhi-NCR, Bangalore & Mumbai
            </span>
          </h1>
          <p className="text-3xl mt-10">
            Experience the taste from around the world without leaving the coziness of home.
          </p>

          <button
            onClick={() => setShowBooking(true)}
            className="bg-orange-500 text-white font-bold text-lg md:text-xl px-8 py-4 rounded-md mt-5 shadow-lg hover:bg-orange-600 hover:shadow-xl transition-all duration-300"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* ===== Booking popup ===== */}
      {showBooking && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-[#fdeee0] text-black flex items-center justify-center gap-10 xl:gap-24 p-4">
          {/* Peach background ki halki wave */}
          <div className="absolute -left-40 top-1/3 w-[140%] h-[60%] bg-[#fff6ee] rounded-[100%] opacity-70 pointer-events-none" />

          {/* Phone frame */}
          <div className="relative w-full max-w-[540px] h-[820px] max-h-[95vh] bg-black rounded-[28px] p-[10px] shrink-0">
            <div className="bg-white rounded-[20px] flex flex-col w-full h-full overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-5 px-6 h-[80px] shrink-0 shadow-[0_4px_8px_rgba(0,0,0,0.12)] z-10">
                <button
                  onClick={() => setShowBooking(false)}
                  aria-label="Back"
                  className="p-1"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <h2 className="text-xl font-bold">Booking Details</h2>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto">
                {/* Date */}
                <div className="px-7 pt-7 pb-5">
                  <p className="font-bold text-lg">Select your party date</p>
                  <div
                    className="flex gap-5 overflow-x-auto mt-5 pb-2"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {dates.map((d) => {
                      const key = d.toDateString();
                      const active = date === key;
                      return (
                        <button
                          key={key}
                          onClick={() => setDate(key)}
                          className={`shrink-0 w-[48px] h-[96px] rounded-full flex flex-col items-center justify-center ${
                            active ? "bg-[#5cb87a] text-white" : "text-gray-900"
                          }`}
                        >
                          <span className="text-[13px] font-semibold">
                            {d.toLocaleString("en", { month: "short" })}
                          </span>
                          <span className="text-xl font-bold my-1">{d.getDate()}</span>
                          <span className="text-xs">
                            {d.toLocaleString("en", { weekday: "short" })}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-gray-200" />

                <div className="px-7 pt-6 pb-8 space-y-6">
                  {/* Serving time */}
                  <div>
                    <label className="text-gray-800">Food Serving Time</label>
                    <Select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="Select Food Serving Time"
                    >
                      <option>12:00 PM</option>
                      <option>1:00 PM</option>
                      <option>2:00 PM</option>
                      <option>7:00 PM</option>
                      <option>8:00 PM</option>
                      <option>9:00 PM</option>
                      <option>10:00 PM</option>
                    </Select>
                    <p className="bg-[#fdeee0] border border-[#f6dcc6] text-gray-800 px-4 py-3 rounded-lg mt-3 text-[15px] leading-snug">
                      Our chef arrives well in advance of serving time to ensure
                      the timely preparation of your food.
                    </p>
                  </div>

                  {/* People */}
                  <div>
                    <label className="text-gray-800">Number of people</label>
                    <Select
                      value={people}
                      onChange={(e) => setPeople(e.target.value)}
                      placeholder="Select number of people"
                    >
                      {[...Array(50)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </Select>
                  </div>

                  {/* Items */}
                  <div>
                    <label className="text-gray-800">Number of items</label>
                    <Select
                      value={items}
                      onChange={(e) => setItems(e.target.value)}
                      placeholder="Select number of items"
                    >
                      {[...Array(15)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-6 h-[110px] shrink-0 border-t border-gray-100">
                <div>
                  <p className="font-bold text-xl">
                    {isValid ? "Ready to continue" : "Please fill the details"}
                  </p>
                  <p className="text-[11px] text-gray-700 font-semibold mt-1">
                    Payable Amount{" "}
                    <span className="text-orange-500">(DETAILS)</span>
                  </p>
                </div>
                <button
                  disabled={!isValid}
                  onClick={() => console.log({ date, time, people, items })}
                  className={`px-9 py-3.5 rounded-lg font-bold text-xl ${
                    isValid
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>

          {/* Right side (badi screen par) */}
          <div className="relative hidden xl:flex flex-col w-[620px] h-[820px] max-h-[95vh]">
            {/* Quote */}
            <div className="relative px-14 pt-16 pb-12">
              <span className="absolute left-0 top-0 text-8xl font-black leading-none font-serif">“</span>
              <span className="absolute right-6 bottom-0 text-8xl font-black leading-none font-serif">”</span>
              <div className="absolute left-4 top-10 bottom-8 w-8 border-l-2 border-b-2 border-black rounded-bl-3xl" />
              <div className="absolute right-0 top-2 w-[75%] h-3/4 border-t-2 border-r-2 border-black rounded-tr-[3rem]" />
              <p className="relative text-5xl font-serif leading-[1.35]">
                NCR's go to platform for cook services
              </p>
            </div>

            {/* Chefs ki image: public/chefs.png mein rakho */}
            <img
              src="/chefs.png"
              alt=""
              className="mt-auto max-h-[430px] object-contain self-center"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>

          {/* Scan to Download App (QR image: public/qr.png) */}
          <div className="absolute bottom-10 right-10 hidden xl:flex items-end gap-3">
            <p className="text-xl leading-snug text-right">
              {/* Scan to<br />Download App */}
            </p>
            <img
              src="/qr.png"
              alt=""
              className="w-30 h-28"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Carousel2;







// import { useState } from "react";
// import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
// import { GiHamburger, GiTireIronCross } from "react-icons/gi";
// import { Link, useLocation } from "react-router-dom";
// import CityModal from "./CityModal"; // 👈 CityModal.jsx isi folder me rakhna

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isLocationOpen, setIsLocationOpen] = useState(false); // 👈 ab ye city popup ko kholta/band karta hai
//   const [selectedCity, setSelectedCity] = useState(null);

//   const { pathname } = useLocation();
//   const isHome = pathname === "/";

//   // Home pe "Select your location", baaki pages pe "Delhi" (ya jo city user chune)
//   const location = selectedCity || (isHome ? "Select your location" : "Delhi");

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   return (
//     <header className="relative w-full z-50 bg-black text-white shadow-lg">
//       <div className="flex items-center justify-between h-[7vw] min-h-[80px] px-[4vw] lg:px-[7vw] gap-4">
//         {/* LEFT: logo + location */}
//         <div className="flex items-center gap-[2vw] shrink-0">
//           <Link to="/" className="flex items-center">
//             <img
//               src="/logo-white.png"
//               alt="ChefKart"
//               className="h-[3.6vw] min-h-[40px] w-auto"
//             />
//           </Link>

//           <div className="relative hidden lg:block">
//             <button
//               onClick={() => setIsLocationOpen(true)} // 👈 dropdown ki jagah popup khulega
//               className="flex items-center gap-2 bg-slate-50 text-slate-700 px-[1vw] py-[0.45vw] rounded-full text-[1vw] whitespace-nowrap focus:outline-none"
//             >
//               <FaMapMarkerAlt className="text-orange-500" />
//               {location}
//               <FaChevronDown className="text-gray-500 text-[0.9vw]" />
//             </button>
//           </div>
//         </div>

//         {/* CENTER: links */}
//         <nav className="hidden md:flex items-center gap-[2.5vw]">
//           <div
//             className="relative"
//             onMouseEnter={() => setIsDropdownOpen(true)}   // 👈 mouse le jate hi khule
//             onMouseLeave={() => setIsDropdownOpen(false)}  // 👈 mouse hatate hi band
//           >
//             <button
//               className={`text-[1.25vw] font-medium hover:text-orange-500 flex items-center whitespace-nowrap focus:outline-none ${
//                 isDropdownOpen ? "text-orange-500" : "text-white"
//               }`}
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2 text-[1vw]">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute left-0 top-full pt-2 w-60 z-10">
//               <div className="bg-white text-black shadow-lg rounded-md">
//                 <Link to="/cook-for-month" onClick={toggleDropdown} className="px-4 py-2 block text-lg font-bold hover:text-orange-500">
//                   Cook for a Month
//                 </Link>
//                 <hr />
//                 <Link to="/one-time-cook" onClick={toggleDropdown} className="px-4 py-2 block text-lg font-bold hover:text-orange-500">
//                   Chefit: One Time Cook
//                 </Link>
//                 <hr />
//                 <Link to="/chef-for-party" onClick={toggleDropdown} className="px-4 py-2 block text-lg font-bold hover:text-orange-500">
//                   Chef for Party
//                 </Link>
//               </div>
//               </div>
//             )}
//           </div>

//           <Link
//             to="/chef-search"
//             className="text-[1.25vw] font-medium hover:text-orange-500 whitespace-nowrap"
//           >
//             Cooks Near Me
//           </Link>
//         </nav>

//         {/* RIGHT: Contact Us + burger */}
//         <div className="flex items-center gap-[1vw] shrink-0">
//           <Link to="/contact" className="hidden md:block">
//             <button className="text-white text-[1.1vw] font-extrabold bg-[#ff961f] py-[0.8vw] px-[1.4vw] rounded-md hover:bg-orange-600 whitespace-nowrap focus:outline-none">
//               Contact Us
//             </button>
//           </Link>

//           <button
//             className="bg-gray-200 text-black rounded-full h-[4vw] w-[4vw] min-h-[52px] min-w-[52px] flex items-center justify-center focus:outline-none"
//             onClick={toggleMenu}
//             aria-label="Toggle Menu"
//           >
//             <GiHamburger className="w-[55%] h-[55%]" />
//           </button>
//         </div>
//       </div>

//       {/* City popup (original jaisa) */}
//       <CityModal
//         open={isLocationOpen}
//         onClose={() => setIsLocationOpen(false)}
//         selectedCity={location}
//         onSelect={(city) => setSelectedCity(city)}
//       />

//       {/* Slide-in Menu */}
//       {isMenuOpen && (
//         <div className="fixed top-0 right-0 h-full w-full md:w-1/2 lg:w-[38vw] bg-white text-black shadow-lg z-50 overflow-y-auto">
//           <div className="flex flex-col p-5 space-y-4">
//             <button className="self-end focus:outline-none" onClick={toggleMenu} aria-label="Close Menu">
//               <GiTireIronCross className="w-10 h-10 text-black" />
//             </button>
//             <Link to="/about" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>About Us</Link>
//             <hr />
//             <Link to="/blog" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Blog</Link>
//             <hr />
//             <Link to="/career" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Career</Link>
//             <hr />
//             <Link to="/join-chefkart" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>ChefKart से जुड़ें</Link>
//             <hr />
//             <Link to="/register-chef" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Registration as the chef</Link>
//             <hr />
//             <Link to="/investor-relation" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Investor Relations</Link>
//             <hr />
//             <Link to="/testimonial" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Testimonials</Link>
//             <hr />
//             <Link to="/contact" onClick={toggleMenu} className="mt-4 inline-flex items-center bg-orange-500 py-2 px-4 rounded text-white text-lg w-fit">
//               Contact Us
//               <FaChevronRight className="ml-1" />
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;