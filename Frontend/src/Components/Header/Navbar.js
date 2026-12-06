// import { useState } from "react";
// import { FaHamburger, FaChevronDown, FaChevronUp, FaChevronRight } from "react-icons/fa";
// import { Link } from "react-router-dom";
// import { GiTireIronCross } from "react-icons/gi";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   return (
//     <header className="fixed top-0 w-full z-50 bg-black text-white shadow-lg">
//       <div className="container mx-auto flex items-center justify-between p-5">
//         {/* Logo */}
//         <Link to="/" className="flex title-font font-medium items-center text-white">
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoErvIxAIWybuxDrbVZuRTz1B3ZaYWZTSqMw&s"
//             alt="Logo"
//             className="w-48 h-auto"
//           />
//         </Link>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex items-center text-base justify-center">
//           <div className="relative">
//             <button
//               className="mr-5 text-2xl text-white hover:text-orange-500 hover:underline flex items-center"
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute mt-2 w-60 bg-white text-black shadow-lg rounded-md z-10">
//                 <Link
//                   to="/cook-for-month"
//                   className="px-4 py-2 block text-lg font-bold hover:text-orange-500"
//                 >
//                   Cook for a Month
//                   <FaChevronRight className="ml-2" />
//                 </Link>
//                 <hr />
//                 <Link
//                   to="/one-time-cook"
//                   className="px-4 py-2 block text-lg font-bold hover:text-orange-500"
//                 >
//                   Chiefit: One Time Cook
//                   <FaChevronRight className="ml-2" />
//                 </Link>
//                 <hr />
//                 <Link
//                   to="/chef-for-party"
//                   className="px-4 py-2 block text-lg font-bold hover:text-orange-500"
//                 >
//                   Chef for Party
//                   <FaChevronRight className="ml-2" />
//                 </Link>
//               </div>
//             )}
//           </div>
//           <Link to="/join-chefkart" className="mr-5 text-2xl text-white hover:underline">
//             ChefKart से जुड़ें
//           </Link>
//           <Link to="/chef-search" className="mr-5 text-2xl text-white hover:underline">
//             Cooks Near Me
//           </Link>
//           <Link to="/contact">
//           <button className="text-white text-2xl bg-orange-500 py-2 px-6 rounded-lg hover:bg-orange-600">
//             Contact Us
//           </button>
//           </Link>
//           <Link to="/register-chef">
//           <button className="text-white text-2xl  py-2 px-6 rounded-lg ">
//             Registration as the chef
//           </button>
//           </Link>
//         </nav>

//         {/* Hamburger Menu Button */}
//         <button
//           className="text-white focus:outline-none"
//           onClick={toggleMenu}
//           aria-label="Toggle Menu"
//         >
//           <FaHamburger className="w-10 h-10" />
//         </button>
//       </div>

//       {/* Slide-in Menu from the Right */}
//       {isMenuOpen && (
//         <div className="fixed top-0 right-0 h-full w-1/2 bg-white text-black shadow-lg z-50">
//           <div className="flex flex-col p-5 space-y-4">
//             {/* Close Button */}
//             <button
//               className="self-end focus:outline-none"
//               onClick={toggleMenu}
//               aria-label="Close Menu"
//             >
//               <GiTireIronCross className="w-10 h-10 text-black" />
//             </button>

//             {/* Menu Links */}
//             <Link
//               to="/about"
//               className="text-lg font-bold hover:text-orange-500"
//               onClick={toggleMenu}
//             >
//               About Us
//             </Link>
//             <hr />
//             <Link
//               to="/blog"
//               className="text-lg font-bold hover:text-orange-500"
//               onClick={toggleMenu}
//             >
//               Blog
//             </Link>
//             <hr />
//             <Link
//               to="/career"
//               className="text-lg font-bold hover:text-orange-500"
//               onClick={toggleMenu}
//             >
//               Career
//             </Link>
//             <hr />
//             <Link
//               to="/investor-relation"
//               className="text-lg font-bold hover:text-orange-500"
//               onClick={toggleMenu}
//             >
//               Investor Relations
//             </Link>
//             <hr />
//             <Link
//               to="/testimonial"
//               className="text-lg font-bold hover:text-orange-500"
//               onClick={toggleMenu}
//             >
//               Testimonials
//             </Link>
//             <hr />
//             <button
//               className="mt-4 inline-flex items-center bg-orange-500 border-0 py-2 px-4 rounded text-white text-lg"
//               onClick={toggleMenu}
//             >
//               Contact Us
//               <FaChevronRight className="ml-1" />
//             </button>
          
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;



// // // import { Link } from "react-router-dom";
// // // import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

// // // // Navbar wala hi logo
// // // const LOGO =
// // //   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoErvIxAIWybuxDrbVZuRTz1B3ZaYWZTSqMw&s";

// // // // Ye 2 files public folder me rakhni hain
// // // const APP_STORE = "/app-store.png";
// // // const GOOGLE_PLAY = "/google-play.png";

// // // const linkClass = "text-gray-600 leading-loose hover:text-gray-800";

// // // const columns = [
// // //   { title: "CATEGORIES", links: ["Cook for a Month", "Blog", "About us"] },
// // //   {
// // //     title: "CATEGORIES",
// // //     links: ["Chefit: One-Time Cook", "ChefKart से जुड़ें", "Cooks Near me"],
// // //   },
// // //   { title: "CATEGORIES", links: ["Chef for Party", "Contact"] },
// // //   { title: "CATEGORIES", links: ["Privacy Policy", "Terms of Service"] },
// // // ];

// // // const socials = [
// // //   { href: "https://www.facebook.com/thechefkart", Icon: FaFacebookF, label: "Facebook" },
// // //   { href: "https://twitter.com/x/migrate", Icon: FaTwitter, label: "Twitter" },
// // //   { href: "https://www.instagram.com/thechefkart/", Icon: FaInstagram, label: "Instagram" },
// // //   { href: "https://www.linkedin.com/company/42762980/", Icon: FaLinkedinIn, label: "LinkedIn" },
// // // ];

// // // const Footer = () => {
// // //   return (
// // //     <footer className="text-gray-600 body-font">
// // //       <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
// // //         {/* Logo + App */}
// // //         <div className="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left">
// // //           <Link
// // //             to="/"
// // //             className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900"
// // //           >
// // //             <img src={LOGO} alt="ChefKart Logo" className="w-48 h-auto" />
// // //           </Link>

// // //           <p className="mt-2 text-black font-bold text-center">Get The App Now</p>

// // //           <div className="flex flex-row justify-center md:justify-start space-x-4 mt-5">
// // //             <img src={APP_STORE} alt="Download on App Store" className="h-12 w-auto" />
// // //             <img src={GOOGLE_PLAY} alt="Get it on Google Play" className="h-12 w-auto" />
// // //           </div>
// // //         </div>

// // //         {/* Footer Links */}
// // //         <div className="flex-grow flex flex-wrap md:pl-20 -mb-10 md:mt-0 mt-10 md:text-left text-center">
// // //           {columns.map((col, i) => (
// // //             <div key={i} className="lg:w-1/4 md:w-1/2 w-full px-4">
// // //               <h2 className="title-font font-bold text-gray-900 tracking-widest text-md mb-3">
// // //                 {col.title}
// // //               </h2>
// // //               <nav className="list-none mb-10">
// // //                 {col.links.map((text) => (
// // //                   <li key={text}>
// // //                     <Link to="#" className={linkClass}>
// // //                       {text}
// // //                     </Link>
// // //                   </li>
// // //                 ))}
// // //               </nav>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       {/* Bottom Footer */}
// // //       <div className="bg-gray-100">
// // //         <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
// // //           <p className="text-black font-bold text-md text-center sm:text-left">
// // //             Copyright 2024 ChefKart Hospitality Pvt Ltd.
// // //           </p>

// // //           <span className="inline-flex sm:ml-auto sm:mt-0 mt-2 justify-center sm:justify-start">
// // //             {socials.map(({ href, Icon, label }) => (
// // //               <a
// // //                 key={label}
// // //                 href={href}
// // //                 target="_blank"
// // //                 rel="noreferrer"
// // //                 aria-label={label}
// // //                 className="ml-3 text-orange-500"
// // //               >
// // //                 <Icon className="w-5 h-5" />
// // //               </a>
// // //             ))}
// // //           </span>
// // //         </div>
// // //       </div>
// // //     </footer>
// // //   );
// // // };

// // // export default Footer;



// import { useState } from "react";
// import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
// import { GiHamburger, GiTireIronCross } from "react-icons/gi";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   return (
//     <header className="fixed top-0 w-full z-50 bg-black text-white shadow-lg">
//       <div className="container mx-auto flex items-center justify-between px-5 py-4">
//         {/* Logo */}
//         <Link to="/" className="flex items-center">
//           {/* <img src="/image.png" alt="ChefKart" className="h-14 w-auto" />
//            */}
//           <img src="/logo-white.png" alt="ChefKart" className="h-12 w-auto" />
//         </Link>

//         {/* Location pill */}
//         <button className="hidden lg:flex items-center gap-2 bg-white text-gray-600 px-4 py-2 rounded-full text-lg">
//           <FaMapMarkerAlt className="text-orange-500" />
//           Select your location
//           <FaChevronDown className="text-gray-500 text-sm" />
//         </button>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex items-center">
//           <div className="relative">
//             <button
//               className="mr-8 text-xl font-semibold text-white hover:text-orange-500 flex items-center"
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2 text-sm">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute mt-2 w-60 bg-white text-black shadow-lg rounded-md z-10">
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
//             )}
//           </div>

//           <Link to="/join-chefkart" className="mr-8 text-xl font-semibold hover:text-orange-500">
//             ChefKart से जुड़ें
//           </Link>
//           <Link to="/chef-search" className="mr-8 text-xl font-semibold hover:text-orange-500">
//             Cooks Near Me
//           </Link>
//           <Link to="/register-chef" className="mr-8 text-xl font-semibold hover:text-orange-500">
//             Registration as the chef
//           </Link>
//           <Link to="/contact">
//             <button className="text-white text-lg font-bold bg-orange-500 py-3 px-6 rounded-lg hover:bg-orange-600">
//               Contact Us
//             </button>
//           </Link>
//         </nav>

//         {/* Hamburger */}
//         <button
//           className="bg-gray-200 text-black rounded-full h-14 w-14 flex items-center justify-center"
//           onClick={toggleMenu}
//           aria-label="Toggle Menu"
//         >
//           <GiHamburger className="w-8 h-8" />
//         </button>
//       </div>

//       {/* Slide-in Menu */}
//       {isMenuOpen && (
//         <div className="fixed top-0 right-0 h-full w-1/2 bg-white text-black shadow-lg z-50">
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
//             <Link to="/investor-relation" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Investor Relations</Link>
//             <hr />
//             <Link to="/testimonial" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Testimonials</Link>
//             <hr />
//             <Link to="/contact" onClick={toggleMenu} className="mt-4 inline-flex items-center bg-orange-500 py-2 px-4 rounded text-white text-lg">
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


// import { useState } from "react";
// import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
// import { GiHamburger, GiTireIronCross } from "react-icons/gi";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   return (
//     <header className="fixed top-0 w-full z-50 bg-black text-white shadow-lg">
//       <div className="container mx-auto flex items-center justify-between px-5 py-3">
//         {/* Logo */}
//         <Link to="/" className="flex items-center">
//           <img src="/logo-white.png" alt="ChefKart" className="h-12 w-auto" />
//         </Link>

//         {/* Location pill */}
//         <button className="hidden lg:flex items-center gap-2 bg-white text-gray-600 px-4 py-2 rounded-full text-lg focus:outline-none">
//           <FaMapMarkerAlt className="text-orange-500" />
//           Select your location
//           <FaChevronDown className="text-gray-500 text-sm" />
//         </button>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex items-center">
//           <div className="relative">
//             <button
//               className="mr-8 text-xl font-semibold text-white hover:text-orange-500 flex items-center focus:outline-none"
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2 text-sm">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute mt-2 w-60 bg-white text-black shadow-lg rounded-md z-10">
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
//             )}
//           </div>

//           <Link to="/chef-search" className="mr-8 text-xl font-semibold hover:text-orange-500">
//             Cooks Near Me
//           </Link>
//           <Link to="/contact">
//             <button className="text-white text-lg font-bold bg-orange-500 py-3 px-6 rounded-lg hover:bg-orange-600 focus:outline-none">
//               Contact Us
//             </button>
//           </Link>
//         </nav>

//         {/* Hamburger */}
//         <button
//           className="bg-gray-200 text-black rounded-full h-14 w-14 flex items-center justify-center focus:outline-none"
//           onClick={toggleMenu}
//           aria-label="Toggle Menu"
//         >
//           <GiHamburger className="w-8 h-8" />
//         </button>
//       </div>

//       {/* Slide-in Menu */}
//       {isMenuOpen && (
//         <div className="fixed top-0 right-0 h-full w-1/2 bg-white text-black shadow-lg z-50 overflow-y-auto">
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



// import { useState } from "react";
// import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
// import { GiHamburger, GiTireIronCross } from "react-icons/gi";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   return (
//     // <header className="fixed top-0 w-full z-50 bg-black text-white shadow-lg">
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

//           <button className="hidden lg:flex items-center gap-2 bg-slate-50 text-slate-700 px-[1vw] py-[0.45vw] rounded-full text-[1vw] whitespace-nowrap focus:outline-none">
//             <FaMapMarkerAlt className="text-orange-500" />
//             Select your location
//             <FaChevronDown className="text-gray-500 text-[0.9vw]" />
//           </button>
//         </div>

//         {/* CENTER: links */}
//         <nav className="hidden md:flex items-center gap-[2.5vw]">
//           <div className="relative">
//             <button
//               className="text-[1.25vw] font-medium text-white hover:text-orange-500 flex items-center whitespace-nowrap focus:outline-none"
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2 text-[1vw]">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute mt-2 w-60 bg-white text-black shadow-lg rounded-md z-10">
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




// import { useState } from "react";
// import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
// import { GiHamburger, GiTireIronCross } from "react-icons/gi";
// import { Link } from "react-router-dom";

// const cities = [
//   "Delhi",
//   "Gurugram",
//   "Noida",
//   "Bengaluru",
//   "Mumbai",
//   "Hyderabad",
//   "Kolkata",
//   "Pune",
// ];

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isLocationOpen, setIsLocationOpen] = useState(false);
  // const [location, setLocation] = useState(() => {
  //   try {
  //     return localStorage.getItem("city") || "Delhi";
  //   } catch (e) {
  //     return "Delhi";
  //   }
  // });

//   const [location, setLocation] = useState(() => {
//     try {
//       return localStorage.getItem("city") || "Select your location";
//     } catch (e) {
//       return "Select your location";
//     }
//   });

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   const selectCity = (city) => {
//     setLocation(city);
//     setIsLocationOpen(false);
//     try {
//       localStorage.setItem("city", city);
//     } catch (e) {
//       // ignore
//     }
//   };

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
//               onClick={() => setIsLocationOpen((prev) => !prev)}
//               className="flex items-center gap-2 bg-slate-50 text-slate-700 px-[1vw] py-[0.45vw] rounded-full text-[1vw] whitespace-nowrap focus:outline-none"
//             >
//               <FaMapMarkerAlt className="text-orange-500" />
//               {location}
//               <FaChevronDown
//                 className={`text-gray-500 text-[0.9vw] transition-transform ${
//                   isLocationOpen ? "rotate-180" : ""
//                 }`}
//               />
//             </button>

//             {isLocationOpen && (
//               <ul className="absolute top-full left-0 mt-2 w-48 bg-white text-slate-800 rounded-lg shadow-lg z-50 overflow-hidden">
//                 {cities.map((city) => (
//                   <li
//                     key={city}
//                     onClick={() => selectCity(city)}
//                     className={`px-4 py-2 cursor-pointer hover:bg-orange-100 ${
//                       city === location ? "bg-orange-50 font-semibold" : ""
//                     }`}
//                   >
//                     {city}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>

//         {/* CENTER: links */}
//         <nav className="hidden md:flex items-center gap-[2.5vw]">
//           <div className="relative">
//             <button
//               className="text-[1.25vw] font-medium text-white hover:text-orange-500 flex items-center whitespace-nowrap focus:outline-none"
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2 text-[1vw]">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute mt-2 w-60 bg-white text-black shadow-lg rounded-md z-10">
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





// import { useState } from "react";
// import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
// import { GiHamburger, GiTireIronCross } from "react-icons/gi";
// import { Link, useLocation } from "react-router-dom";

// const cities = [
//   "Delhi",
//   "Gurugram",
//   "Noida",
//   "Bengaluru",
//   "Mumbai",
//   "Hyderabad",
//   "Kolkata",
//   "Pune",
// ];

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isLocationOpen, setIsLocationOpen] = useState(false);
//   const [selectedCity, setSelectedCity] = useState(null);

//   const { pathname } = useLocation();
//   const isHome = pathname === "/";

//   // Home pe "Select your location", baaki pages pe "Delhi" (ya jo city user chune)
//   const location = selectedCity || (isHome ? "Select your location" : "Delhi");

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);
//   const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

//   const selectCity = (city) => {
//     setSelectedCity(city);
//     setIsLocationOpen(false);
//   };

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
//               onClick={() => setIsLocationOpen((prev) => !prev)}
//               className="flex items-center gap-2 bg-slate-50 text-slate-700 px-[1vw] py-[0.45vw] rounded-full text-[1vw] whitespace-nowrap focus:outline-none"
//             >
//               <FaMapMarkerAlt className="text-orange-500" />
//               {location}
//               <FaChevronDown
//                 className={`text-gray-500 text-[0.9vw] transition-transform ${
//                   isLocationOpen ? "rotate-180" : ""
//                 }`}
//               />
//             </button>

//             {isLocationOpen && (
//               <ul className="absolute top-full left-0 mt-2 w-48 bg-white text-slate-800 rounded-lg shadow-lg z-50 overflow-hidden">
//                 {cities.map((city) => (
//                   <li
//                     key={city}
//                     onClick={() => selectCity(city)}
//                     className={`px-4 py-2 cursor-pointer hover:bg-orange-100 ${
//                       city === location ? "bg-orange-50 font-semibold" : ""
//                     }`}
//                   >
//                     {city}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>

//         {/* CENTER: links */}
//         <nav className="hidden md:flex items-center gap-[2.5vw]">
//           <div className="relative">
//             <button
//               className="text-[1.25vw] font-medium text-white hover:text-orange-500 flex items-center whitespace-nowrap focus:outline-none"
//               onClick={toggleDropdown}
//             >
//               Our Services
//               <span className="ml-2 text-[1vw]">
//                 {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
//               </span>
//             </button>
//             {isDropdownOpen && (
//               <div className="absolute mt-2 w-60 bg-white text-black shadow-lg rounded-md z-10">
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



import { useState } from "react";
import { FaChevronDown, FaChevronUp, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
import { GiHamburger, GiTireIronCross } from "react-icons/gi";
import { Link, useLocation } from "react-router-dom";

const cities = [
  "Delhi",
  "Gurugram",
  "Noida",
  "Bengaluru",
  "Mumbai",
  "Hyderabad",
  "Kolkata",
  "Pune",
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);

  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // Home pe "Select your location", baaki pages pe "Delhi" (ya jo city user chune)
  const location = selectedCity || (isHome ? "Select your location" : "Delhi");

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const selectCity = (city) => {
    setSelectedCity(city);
    setIsLocationOpen(false);
  };

  return (
    <header className="relative w-full z-50 bg-black text-white shadow-lg">
      <div className="flex items-center justify-between h-[7vw] min-h-[80px] px-[4vw] lg:px-[7vw] gap-4">
        {/* LEFT: logo + location */}
        <div className="flex items-center gap-[2vw] shrink-0">
          <Link to="/" className="flex items-center">
            <img
              src="/logo-white.png"
              alt="ChefKart"
              className="h-[3.6vw] min-h-[40px] w-auto"
            />
          </Link>

          {/* Location dropdown: hover pe khulta hai */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => setIsLocationOpen(true)}
            onMouseLeave={() => setIsLocationOpen(false)}
          >
            <button
              onClick={() => setIsLocationOpen(true)}
              className="flex items-center gap-2 bg-slate-50 text-slate-700 px-[1vw] py-[0.45vw] rounded-full text-[1vw] whitespace-nowrap focus:outline-none"
            >
              <FaMapMarkerAlt className="text-orange-500" />
              {location}
              <FaChevronDown
                className={`text-gray-500 text-[0.9vw] transition-transform ${
                  isLocationOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isLocationOpen && (
              <div className="absolute top-full left-0 pt-2 z-50">
                <ul className="w-48 bg-white text-slate-800 rounded-lg shadow-lg overflow-hidden">
                  {cities.map((city) => (
                    <li
                      key={city}
                      onClick={() => selectCity(city)}
                      className={`px-4 py-2 cursor-pointer hover:bg-orange-100 ${
                        city === location ? "bg-orange-50 font-semibold" : ""
                      }`}
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* CENTER: links */}
        <nav className="hidden md:flex items-center gap-[2.5vw]">
          {/* Our Services dropdown: hover pe khulta hai */}
          <div
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button
              className="text-[1.25vw] font-medium text-white hover:text-orange-500 flex items-center whitespace-nowrap focus:outline-none"
              onClick={() => setIsDropdownOpen(true)}
            >
              Our Services
              <span className="ml-2 text-[1vw]">
                {isDropdownOpen ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 z-10">
                <div className="w-60 bg-white text-black shadow-lg rounded-md">
                  <Link
                    to="/cook-for-month"
                    onClick={() => setIsDropdownOpen(false)}
                    className="px-4 py-2 block text-lg font-bold hover:text-orange-500"
                  >
                    Cook for a Month
                  </Link>
                  <hr />
                  <Link
                    to="/one-time-cook"
                    onClick={() => setIsDropdownOpen(false)}
                    className="px-4 py-2 block text-lg font-bold hover:text-orange-500"
                  >
                    Chefit: One Time Cook
                  </Link>
                  <hr />
                  <Link
                    to="/chef-for-party"
                    onClick={() => setIsDropdownOpen(false)}
                    className="px-4 py-2 block text-lg font-bold hover:text-orange-500"
                  >
                    Chef for Party
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/chef-search"
            className="text-[1.25vw] font-medium hover:text-orange-500 whitespace-nowrap"
          >
            Cooks Near Me
          </Link>
        </nav>

        {/* RIGHT: Contact Us + burger */}
        <div className="flex items-center gap-[1vw] shrink-0">
          <Link to="/contact" className="hidden md:block">
            <button className="text-white text-[1.1vw] font-extrabold bg-[#ff961f] py-[0.8vw] px-[1.4vw] rounded-md hover:bg-orange-600 whitespace-nowrap focus:outline-none">
              Contact Us
            </button>
          </Link>

          <button
            className="bg-gray-200 text-black rounded-full h-[4vw] w-[4vw] min-h-[52px] min-w-[52px] flex items-center justify-center focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <GiHamburger className="w-[55%] h-[55%]" />
          </button>
        </div>
      </div>

      {/* Slide-in Menu */}
      {isMenuOpen && (
        <div className="fixed top-0 right-0 h-full w-full md:w-1/2 lg:w-[38vw] bg-white text-black shadow-lg z-50 overflow-y-auto">
          <div className="flex flex-col p-5 space-y-4">
            <button className="self-end focus:outline-none" onClick={toggleMenu} aria-label="Close Menu">
              <GiTireIronCross className="w-10 h-10 text-black" />
            </button>
            <Link to="/about" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>About Us</Link>
            <hr />
            <Link to="/blog" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Blog</Link>
            <hr />
            <Link to="/career" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Career</Link>
            <hr />
            <Link to="/join-chefkart" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>ChefKart से जुड़ें</Link>
            <hr />
            <Link to="/register-chef" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Registration as the chef</Link>
            <hr />
            <Link to="/investor-relation" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Investor Relations</Link>
            <hr />
            <Link to="/testimonial" className="text-lg font-bold hover:text-orange-500" onClick={toggleMenu}>Testimonials</Link>
            <hr />
            <Link to="/contact" onClick={toggleMenu} className="mt-4 inline-flex items-center bg-orange-500 py-2 px-4 rounded text-white text-lg w-fit">
              Contact Us
              <FaChevronRight className="ml-1" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;