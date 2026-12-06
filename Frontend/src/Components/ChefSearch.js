// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// const ChefDirectory = () => {
//   //handle the api calls and data fetching for the chef directory
//   //useState to manage the state of chefs and search filters
//   const [chefs, setChefs] = useState([]);

//   //search  filter of chef
//   const [search, setSearch] = useState("");
//   //useNavigate is used to navigate to different routes
//    const navigate = useNavigate();

//   const [filters, setFilters] = useState({
//     city: "",
//     area: "",
//     locality: "",
//   });

//   useEffect(() => {
//     const fetchChefs = async () => {
//       try {
//         const response = await axios.get("http://localhost:8000/chef/get");
//         if (response.data && response.data.data) {

//           setChefs(response.data.data);
//         }
//       } catch (error) {
//         console.error("Error fetching chefs:", error);
//       }
//     };

//     fetchChefs();
//   }, []);
// // filter the chefs based on the search input and selected filters
//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({ ...prev, [name]: value }));
//   };

  
//   const filteredChefs = chefs.filter((chef) => {
//     const matchesGlobalSearch =
//       chef.name.toLowerCase().includes(search.toLowerCase()) ||
//       chef.phone.includes(search);
//     const matchesCity =
//       filters.city === "" ||
//       chef.city?.toLowerCase().includes(filters.city.toLowerCase());
//     const matchesArea =
//       filters.area === "" ||
//       chef.area?.toLowerCase().includes(filters.area.toLowerCase());
//     const matchesLocality =
//       filters.locality === "" ||
//       chef.Address?.toLowerCase().includes(filters.locality.toLowerCase());

//     return matchesGlobalSearch && matchesCity && matchesArea && matchesLocality;
//   });

//   return (
//     <div className="p-4 bg-gray-100 min-h-screen mt-16">
//       {/* Search Filters */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//         <input
//           type="text"
//           placeholder="Global Search..."
//           className="p-2 border rounded shadow-sm"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <input
//           type="text"
//           name="city"
//           placeholder="Search by City"
//           className="p-2 border rounded shadow-sm"
//           value={filters.city}
//           onChange={handleFilterChange}
//         />
//         <input
//           type="text"
//           name="area"
//           placeholder="Search by Area"
//           className="p-2 border rounded shadow-sm"
//           value={filters.area}
//           onChange={handleFilterChange}
//         />
//         <input
//           type="text"
//           name="locality"
//           placeholder="Search by Locality"
//           className="p-2 border rounded shadow-sm"
//           value={filters.locality}
//           onChange={handleFilterChange}
//         />
//       </div>

//       {/* Chefs List */}
//       <h1 className="text-xl font-bold mb-4">Trending cooks</h1>
//       <div className="grid grid-cols-1 mt-5 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredChefs.map((chef, index) => (
//           <div
//             key={index}
//             onClick={() => navigate(`/chef/${chef._id}`)}
//             className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
//           >
//             <div className="flex items-center space-x-4">
//               <img
//                 src={chef.profilepic || "https://via.placeholder.com/64"}
//                 alt={chef.name}
//                 className="w-16 h-16 rounded-full object-cover"
//               />
//               <div>
//                 <h3 className="text-lg font-semibold">{chef.name}</h3>
//                 <p className="text-sm text-gray-500">
//                   {chef.city}, {chef.area}
//                 </p>
//               </div>
//             </div>
//             <div className="mt-4">
//               <p className="text-sm">
//                 ⭐ {chef.starRating || "0"} ({chef.totalRatings || "0"} Ratings)
//               </p>
//               <p className="text-sm">📞 {chef.phone}</p>
//               <p className="text-sm">
//                 Experience: {chef.experience || "N/A"}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ChefDirectory;






// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// // cuisines ["North Indian", ...] ya [{ name: "Chinese", level: "gold" | "silver" }] dono chalega
// const normalize = (list = []) =>
//   list.map((c) => (typeof c === "string" ? { name: c, level: "gold" } : { level: "gold", ...c }));

// const Medal = ({ silver }) => (
//   <span className={`text-2xl leading-none ${silver ? "grayscale opacity-80" : ""}`}>🏅</span>
// );

// const Dot = ({ color }) => (
//   <span
//     className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-[5px] border-2"
//     style={{ borderColor: color }}
//   >
//     <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
//   </span>
// );

// const ChefDirectory = () => {
//   const navigate = useNavigate();
//   const [chefs, setChefs] = useState([]);
//   const [area, setArea] = useState("");
//   const [diet, setDiet] = useState(null); // "veg" | "nonveg"
//   const [gender, setGender] = useState(null); // "female" | "male"

//   useEffect(() => {
//     const fetchChefs = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/chef/get");
//         if (res.data && res.data.data) setChefs(res.data.data);
//       } catch (err) {
//         console.error("Error fetching chefs:", err);
//       }
//     };
//     fetchChefs();
//   }, []);

//   const areas = [...new Set(chefs.map((c) => c.area).filter(Boolean))];
//   const toggle = (v, cur, set) => set(cur === v ? null : v);

//   const filtered = chefs.filter((c) => {
//     const okArea = !area || c.area === area;
//     const okDiet = !diet || c.foodType?.toLowerCase().replace("-", "") === diet;
//     const okGender = !gender || c.gender?.toLowerCase() === gender;
//     return okArea && okDiet && okGender;
//   });

//   const chip = (active) =>
//     `flex items-center gap-3 h-14 px-6 rounded-full bg-white text-[20px] text-gray-900 border transition ${
//       active ? "border-orange-500 shadow-sm" : "border-gray-200 hover:border-orange-300"
//     }`;

//   return (
//     <div className="bg-[#fcfcfd] min-h-screen mt-16 py-8">
//       <div className="max-w-[1670px] mx-auto px-4 md:px-8">
//         {/* Filters */}
//         <div className="flex flex-wrap items-center gap-3 mb-8">
//           <div className="relative">
//             <select
//               value={area}
//               onChange={(e) => setArea(e.target.value)}
//               className="appearance-none h-14 pl-12 pr-12 rounded-full bg-white border border-gray-200 text-[20px] text-gray-900 cursor-pointer"
//             >
//               <option value="">All areas</option>
//               {areas.map((a) => (
//                 <option key={a} value={a}>{a}</option>
//               ))}
//             </select>
//             <span className="absolute left-5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none">📍</span>
//             <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none">⌄</span>
//           </div>

//           <span className="hidden md:block w-px h-9 bg-gray-300 mx-2" />

//           <button onClick={() => toggle("veg", diet, setDiet)} className={chip(diet === "veg")}>
//             <Dot color="#16a34a" /> Veg
//           </button>
//           <button onClick={() => toggle("nonveg", diet, setDiet)} className={chip(diet === "nonveg")}>
//             <Dot color="#b91c1c" /> Non-veg
//           </button>

//           <span className="hidden md:block w-px h-9 bg-gray-300 mx-2" />

//           <button onClick={() => toggle("female", gender, setGender)} className={chip(gender === "female")}>
//             Female
//           </button>
//           <button onClick={() => toggle("male", gender, setGender)} className={chip(gender === "male")}>
//             Male
//           </button>
//         </div>

//         {/* Cards */}
//         <div className="flex flex-col gap-8">
//           {filtered.map((chef) => {
//             const cuisines = normalize(chef.cuisines);
//             const expert = cuisines.filter((c) => c.level !== "silver").length;
//             return (
//               <div
//                 key={chef._id}
//                 onClick={() => navigate(`/chef/${chef._id}`)}
//                 className="relative bg-white rounded-[32px] border border-orange-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-md transition cursor-pointer overflow-hidden"
//               >
//                 {/* top */}
//                 <div className="flex items-start gap-6 px-8 pt-5 pb-5">
//                   <div className="relative shrink-0">
//                     <img
//                       src={chef.profilepic || "https://via.placeholder.com/108"}
//                       alt={chef.name}
//                       className="w-[108px] h-[108px] rounded-full object-cover bg-orange-200"
//                     />
//                     <span className="absolute top-1 right-0 w-6 h-6 rounded-full bg-green-600 text-white text-xs flex items-center justify-center border-2 border-white">
//                       ✓
//                     </span>
//                   </div>

//                   <div className="pt-3">
//                     <h3 className="text-[28px] font-semibold text-gray-900 leading-tight">
//                       {chef.name}
//                     </h3>
//                     <div className="flex items-center gap-5 mt-2 text-[24px] text-gray-900">
//                       <span className="flex items-center gap-2">
//                         <span>★</span>
//                         <b className="font-semibold">{chef.starRating || "0"}</b>
//                         <span className="text-gray-400">({chef.totalRatings || 0})</span>
//                       </span>
//                       <span className="w-px h-5 bg-gray-300" />
//                       <span className="flex items-center gap-2">
//                         <span>👨‍🍳</span>
//                         <b className="font-semibold">{chef.experience || 0} Yrs</b>
//                       </span>
//                     </div>
//                   </div>

//                   {chef.isMasterChef && (
//                     <span className="ml-auto pt-3 text-orange-500 font-semibold text-[22px] whitespace-nowrap">
//                       🏅 Master Chef
//                     </span>
//                   )}
//                 </div>

//                 {/* dashed line */}
//                 <div className="mx-8 border-t border-dashed border-gray-300" />

//                 {/* cuisines */}
//                 <div className="flex flex-wrap items-center gap-4 px-8 py-6 md:pr-[340px] min-h-[96px]">
//                   {cuisines.map((c) => (
//                     <span
//                       key={c.name}
//                       className="flex items-center gap-3 h-[52px] px-5 rounded-full bg-[#fff8f0] text-[22px] text-gray-900"
//                     >
//                       <Medal silver={c.level === "silver"} />
//                       {c.name}
//                     </span>
//                   ))}
//                 </div>

//                 {/* bottom right badge */}
//                 {cuisines.length > 0 && (
//                   <div className="absolute right-0 bottom-0 bg-[#fff8f0] text-orange-500 text-[26px] font-medium px-8 py-5 rounded-tl-[32px]">
//                     Expert in {expert} cuisine
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChefDirectory;




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// // cuisines ["North Indian", ...] ya [{ name: "Chinese", level: "gold" | "silver" }] dono chalega
// const normalize = (list = []) =>
//   list.map((c) => (typeof c === "string" ? { name: c, level: "gold" } : { level: "gold", ...c }));

// const Medal = ({ silver }) => (
//   <span className={`text-xl leading-none ${silver ? "grayscale opacity-80" : ""}`}>🏅</span>
// );

// const Dot = ({ color }) => (
//   <span
//     className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[4px] border-2"
//     style={{ borderColor: color }}
//   >
//     <span className="w-2 h-2 rounded-full" style={{ background: color }} />
//   </span>
// );

// const ChefDirectory = () => {
//   const navigate = useNavigate();
//   const [chefs, setChefs] = useState([]);
//   const [area, setArea] = useState("");
//   const [diet, setDiet] = useState(null); // "veg" | "nonveg"
//   const [gender, setGender] = useState(null); // "female" | "male"

//   useEffect(() => {
//     const fetchChefs = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/chef/get");
//         if (res.data && res.data.data) setChefs(res.data.data);
//       } catch (err) {
//         console.error("Error fetching chefs:", err);
//       }
//     };
//     fetchChefs();
//   }, []);

//   const areas = [...new Set(chefs.map((c) => c.area).filter(Boolean))];
//   const toggle = (v, cur, set) => set(cur === v ? null : v);

//   const filtered = chefs.filter((c) => {
//     const okArea = !area || c.area === area;
//     const okDiet = !diet || c.foodType?.toLowerCase().replace("-", "") === diet;
//     const okGender = !gender || c.gender?.toLowerCase() === gender;
//     return okArea && okDiet && okGender;
//   });

//   const chip = (active) =>
//     `flex items-center gap-2 h-11 px-5 rounded-full bg-white text-base text-gray-900 border transition ${
//       active ? "border-orange-500 shadow-sm" : "border-gray-200 hover:border-orange-300"
//     }`;

//   return (
//     <div className="bg-[#fcfcfd] min-h-screen mt-16 py-8">
//       <div className="max-w-[1670px] mx-auto px-4 md:px-8">
//         {/* Filters */}
//         <div className="flex flex-wrap items-center gap-3 mb-8">
//           <div className="relative">
//             <select
//               value={area}
//               onChange={(e) => setArea(e.target.value)}
//               className="appearance-none h-11 pl-10 pr-10 rounded-full bg-white border border-gray-200 text-base text-gray-900 cursor-pointer"
//             >
//               <option value="">All areas</option>
//               {areas.map((a) => (
//                 <option key={a} value={a}>{a}</option>
//               ))}
//             </select>
//             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none">📍</span>
//             <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none">⌄</span>
//           </div>

//           <span className="hidden md:block w-px h-7 bg-gray-300 mx-2" />

//           <button onClick={() => toggle("veg", diet, setDiet)} className={chip(diet === "veg")}>
//             <Dot color="#16a34a" /> Veg
//           </button>
//           <button onClick={() => toggle("nonveg", diet, setDiet)} className={chip(diet === "nonveg")}>
//             <Dot color="#b91c1c" /> Non-veg
//           </button>

//           <span className="hidden md:block w-px h-7 bg-gray-300 mx-2" />

//           <button onClick={() => toggle("female", gender, setGender)} className={chip(gender === "female")}>
//             Female
//           </button>
//           <button onClick={() => toggle("male", gender, setGender)} className={chip(gender === "male")}>
//             Male
//           </button>
//         </div>

//         {/* Cards */}
//         <div className="flex flex-col gap-8">
//           {filtered.map((chef) => {
//             const cuisines = normalize(chef.cuisines);
//             const expert = cuisines.filter((c) => c.level !== "silver").length;
//             return (
//               <div
//                 key={chef._id}
//                 onClick={() => navigate(`/chef/${chef._id}`)}
//                 className="relative bg-white rounded-[26px] border border-orange-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-md transition cursor-pointer overflow-hidden"
//               >
//                 {/* top */}
//                 <div className="flex items-start gap-5 px-6 pt-4 pb-4">
//                   <div className="relative shrink-0">
//                     <img
//                       src={chef.profilepic || "https://via.placeholder.com/108"}
//                       alt={chef.name}
//                       className="w-[86px] h-[86px] rounded-full object-cover bg-orange-200"
//                     />
//                     <span className="absolute top-1 right-0 w-5 h-5 rounded-full bg-green-600 text-white text-[10px] flex items-center justify-center border-2 border-white">
//                       ✓
//                     </span>
//                   </div>

//                   <div className="pt-2">
//                     <h3 className="text-[22px] font-semibold text-gray-900 leading-tight">
//                       {chef.name}
//                     </h3>
//                     <div className="flex items-center gap-4 mt-1 text-[18px] text-gray-900">
//                       <span className="flex items-center gap-2">
//                         <span>★</span>
//                         <b className="font-semibold">{chef.starRating || "0"}</b>
//                         <span className="text-gray-400">({chef.totalRatings || 0})</span>
//                       </span>
//                       <span className="w-px h-4 bg-gray-300" />
//                       <span className="flex items-center gap-2">
//                         <span>👨‍🍳</span>
//                         <b className="font-semibold">{chef.experience || 0} Yrs</b>
//                       </span>
//                     </div>
//                   </div>

//                   {chef.isMasterChef && (
//                     <span className="ml-auto pt-2 text-amber-500 font-semibold text-base whitespace-nowrap">
//                       🏅 Master Chef
//                     </span>
//                   )}
//                 </div>

//                 {/* dashed line */}
//                 <div className="mx-6 border-t border-dashed border-gray-300" />

//                 {/* cuisines */}
//                 <div className="flex flex-wrap items-center gap-3 px-6 py-5 md:pr-[270px] min-h-[80px]">
//                   {cuisines.map((c) => (
//                     <span
//                       key={c.name}
//                       className="flex items-center gap-2 h-10 px-4 rounded-full bg-[#fff8f0] text-base text-gray-900"
//                     >
//                       <Medal silver={c.level === "silver"} />
//                       {c.name}
//                     </span>
//                   ))}
//                 </div>

//                 {/* bottom right badge */}
//                 {cuisines.length > 0 && (
//                   <div className="absolute right-0 bottom-0 bg-[#fff8f0] text-orange-500 text-xl font-medium px-6 py-4 rounded-tl-[26px]">
//                     Expert in {expert} cuisine
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChefDirectory;




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// // cuisines ["North Indian", ...] ya [{ name: "Chinese", level: "gold" | "silver" }] dono chalega
// const normalize = (list = []) =>
//   list.map((c) => (typeof c === "string" ? { name: c, level: "gold" } : { level: "gold", ...c }));

// const Medal = ({ silver }) => (
//   <span className={`text-xl leading-none ${silver ? "grayscale opacity-80" : ""}`}>🏅</span>
// );

// const Dot = ({ color }) => (
//   <span
//     className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[4px] border-2"
//     style={{ borderColor: color }}
//   >
//     <span className="w-2 h-2 rounded-full" style={{ background: color }} />
//   </span>
// );

// const ChefDirectory = () => {
//   const navigate = useNavigate();
//   const [chefs, setChefs] = useState([]);
//   const [area, setArea] = useState("");
//   const [diet, setDiet] = useState(null); // "veg" | "nonveg"
//   const [gender, setGender] = useState(null); // "female" | "male"

//   useEffect(() => {
//     const fetchChefs = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/chef/get");
//         if (res.data && res.data.data) setChefs(res.data.data);
//       } catch (err) {
//         console.error("Error fetching chefs:", err);
//       }
//     };
//     fetchChefs();
//   }, []);

//   const areas = [...new Set(chefs.map((c) => c.area).filter(Boolean))];
//   const toggle = (v, cur, set) => set(cur === v ? null : v);

//   const filtered = chefs.filter((c) => {
//     const okArea = !area || c.area === area;
//     const okDiet = !diet || c.foodType?.toLowerCase().replace("-", "") === diet;
//     const okGender = !gender || c.gender?.toLowerCase() === gender;
//     return okArea && okDiet && okGender;
//   });

//   const chip = (active) =>
//     `flex items-center gap-2 h-11 px-5 rounded-full bg-white text-base text-gray-900 border transition ${
//       active ? "border-orange-500 shadow-sm" : "border-gray-200 hover:border-orange-300"
//     }`;

//   return (
//     <div className="bg-[#fcfcfd] min-h-screen pt-6 pb-8">
//       <div className="max-w-[1500px] mx-auto px-4 md:px-8">
//         {/* Filters */}
//         <div className="flex flex-wrap items-center gap-3 mb-6">
//           <div className="relative">
//             <select
//               value={area}
//               onChange={(e) => setArea(e.target.value)}
//               className="appearance-none h-11 pl-10 pr-10 rounded-full bg-white border border-gray-200 text-base text-gray-900 cursor-pointer"
//             >
//               <option value="">All areas</option>
//               {areas.map((a) => (
//                 <option key={a} value={a}>{a}</option>
//               ))}
//             </select>
//             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none">📍</span>
//             <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none">⌄</span>
//           </div>

//           <span className="hidden md:block w-px h-7 bg-gray-300 mx-2" />

//           <button onClick={() => toggle("veg", diet, setDiet)} className={chip(diet === "veg")}>
//             <Dot color="#16a34a" /> Veg
//           </button>
//           <button onClick={() => toggle("nonveg", diet, setDiet)} className={chip(diet === "nonveg")}>
//             <Dot color="#b91c1c" /> Non-veg
//           </button>

//           <span className="hidden md:block w-px h-7 bg-gray-300 mx-2" />

//           <button onClick={() => toggle("female", gender, setGender)} className={chip(gender === "female")}>
//             Female
//           </button>
//           <button onClick={() => toggle("male", gender, setGender)} className={chip(gender === "male")}>
//             Male
//           </button>
//         </div>

//         {/* Cards */}
//         <div className="flex flex-col gap-6">
//           {filtered.map((chef) => {
//             const cuisines = normalize(chef.cuisines);
//             const expert = cuisines.filter((c) => c.level !== "silver").length;
//             return (
//               <div
//                 key={chef._id}
//                 onClick={() => navigate(`/chef/${chef._id}`)}
//                 className="relative bg-white rounded-[26px] border border-orange-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-md transition cursor-pointer overflow-hidden"
//               >
//                 {/* top */}
//                 <div className="flex items-start gap-5 px-6 pt-4 pb-4">
//                   <div className="relative shrink-0">
//                     <img
//                       src={chef.profilepic || "https://via.placeholder.com/108"}
//                       alt={chef.name}
//                       className="w-[108px] h-[108px] rounded-full object-cover bg-orange-200"
//                     />
//                     <span className="absolute top-1 right-0 w-5 h-5 rounded-full bg-green-600 text-white text-[10px] flex items-center justify-center border-2 border-white">
//                       ✓
//                     </span>
//                   </div>

//                   <div className="pt-4">
//                     <h3 className="text-[22px] font-semibold text-gray-900 leading-tight">
//                       {chef.name}
//                     </h3>
//                     <div className="flex items-center gap-4 mt-1 text-[18px] text-gray-900">
//                       <span className="flex items-center gap-2">
//                         <span>★</span>
//                         <b className="font-semibold">{chef.starRating || "0"}</b>
//                         <span className="text-gray-400">({chef.totalRatings || 0})</span>
//                       </span>
//                       <span className="w-px h-4 bg-gray-300" />
//                       <span className="flex items-center gap-2">
//                         <span>👨‍🍳</span>
//                         <b className="font-semibold">{chef.experience || 0} Yrs</b>
//                       </span>
//                     </div>
//                   </div>

//                   {chef.isMasterChef && (
//                     <span className="ml-auto pt-4 text-amber-500 font-semibold text-base whitespace-nowrap">
//                       🏅 Master Chef
//                     </span>
//                   )}
//                 </div>

//                 {/* dashed line */}
//                 <div className="mx-6 border-t border-dashed border-gray-300" />

//                 {/* cuisines */}
//                 <div className="flex flex-wrap items-center gap-3 px-6 py-5 md:pr-[270px] min-h-[80px]">
//                   {cuisines.map((c) => (
//                     <span
//                       key={c.name}
//                       className="flex items-center gap-2 h-10 px-4 rounded-full bg-[#fff8f0] text-base text-gray-900"
//                     >
//                       <Medal silver={c.level === "silver"} />
//                       {c.name}
//                     </span>
//                   ))}
//                 </div>

//                 {/* bottom right badge */}
//                 {cuisines.length > 0 && (
//                   <div className="absolute right-0 bottom-0 bg-[#fff8f0] text-orange-500 text-xl font-medium px-6 py-4 rounded-tl-[26px]">
//                     Expert in {expert} cuisine
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChefDirectory;





import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// cuisines ["North Indian", ...] ya [{ name: "Chinese", level: "gold" | "silver" }]
// ya "North Indian, Chinese" (comma wali string) — teeno chalenge
const normalize = (list) => {
  if (!list) return [];
  const arr = Array.isArray(list)
    ? list
    : String(list).split(",").map((s) => s.trim()).filter(Boolean);
  return arr.map((c) =>
    typeof c === "string" ? { name: c, level: "gold" } : { level: "gold", ...c }
  );
};

const Medal = ({ silver }) => (
  <span className={`text-xl leading-none ${silver ? "grayscale opacity-80" : ""}`}>🏅</span>
);

const Dot = ({ color }) => (
  <span
    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[4px] border-2"
    style={{ borderColor: color }}
  >
    <span className="w-2 h-2 rounded-full" style={{ background: color }} />
  </span>
);

// photo na ho to naam ka pehla akshar dikhao (external placeholder ki zarurat nahi)
const Avatar = ({ src, name }) =>
  src ? (
    <img
      src={src}
      alt={name}
      className="w-[108px] h-[108px] rounded-full object-cover bg-orange-200"
    />
  ) : (
    <div className="w-[108px] h-[108px] rounded-full bg-orange-200 flex items-center justify-center text-4xl font-semibold text-orange-700">
      {(name || "?").replace(/^(mr|mrs|ms)\.?\s*/i, "").charAt(0).toUpperCase()}
    </div>
  );

const ChefDirectory = () => {
  const navigate = useNavigate();
  const [chefs, setChefs] = useState([]);
  const [area, setArea] = useState("");
  const [diet, setDiet] = useState(null); // "veg" | "nonveg"
  const [gender, setGender] = useState(null); // "female" | "male"

  useEffect(() => {
    const fetchChefs = async () => {
      try {
        const res = await axios.get("http://localhost:8000/chef/get");
        if (res.data && res.data.data) setChefs(res.data.data);
      } catch (err) {
        console.error("Error fetching chefs:", err);
      }
    };
    fetchChefs();
  }, []);

  const areas = [...new Set(chefs.map((c) => c.area).filter(Boolean))];
  const toggle = (v, cur, set) => set(cur === v ? null : v);

  const filtered = chefs.filter((c) => {
    const okArea = !area || c.area === area;
    const okDiet = !diet || c.foodType?.toLowerCase().replace("-", "") === diet;
    const okGender = !gender || c.gender?.toLowerCase() === gender;
    return okArea && okDiet && okGender;
  });

  const chip = (active) =>
    `flex items-center gap-2 h-11 px-5 rounded-full bg-white text-base text-gray-900 border transition ${
      active ? "border-orange-500 shadow-sm" : "border-gray-200 hover:border-orange-300"
    }`;

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-8">
      {/* Filters — sticky (scroll karne par upar chipka rahega) */}
      <div className="sticky top-0 z-20 bg-[#fcfcfd] pt-6 pb-4">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="appearance-none h-11 pl-10 pr-10 rounded-full bg-white border border-gray-200 text-base text-gray-900 cursor-pointer"
              >
                <option value="">All areas</option>
                {areas.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none">📍</span>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none">⌄</span>
            </div>

            <span className="hidden md:block w-px h-7 bg-gray-300 mx-2" />

            <button onClick={() => toggle("veg", diet, setDiet)} className={chip(diet === "veg")}>
              <Dot color="#16a34a" /> Veg
            </button>
            <button onClick={() => toggle("nonveg", diet, setDiet)} className={chip(diet === "nonveg")}>
              <Dot color="#b91c1c" /> Non-veg
            </button>

            <span className="hidden md:block w-px h-7 bg-gray-300 mx-2" />

            <button onClick={() => toggle("female", gender, setGender)} className={chip(gender === "female")}>
              Female
            </button>
            <button onClick={() => toggle("male", gender, setGender)} className={chip(gender === "male")}>
              Male
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        {/* Cards */}
        <div className="flex flex-col gap-6">
          {filtered.map((chef) => {
            const cuisines = normalize(chef.cuisines);
            const expert = cuisines.filter((c) => c.level !== "silver").length;
            return (
              <div
                key={chef._id}
                onClick={() => navigate(`/chef/${chef._id}`)}
                className="relative bg-white rounded-[26px] border border-orange-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-md transition cursor-pointer overflow-hidden"
              >
                {/* top */}
                <div className="flex items-start gap-5 px-6 pt-4 pb-4">
                  <div className="relative shrink-0">
                    <Avatar src={chef.profilepic} name={chef.name} />
                    <span className="absolute top-1 right-0 w-5 h-5 rounded-full bg-green-600 text-white text-[10px] flex items-center justify-center border-2 border-white">
                      ✓
                    </span>
                  </div>

                  <div className="pt-4">
                    <h3 className="text-[22px] font-semibold text-gray-900 leading-tight">
                      {chef.name}
                    </h3>
                    <div className="flex items-center gap-4 mt-1 text-[18px] text-gray-900">
                      <span className="flex items-center gap-2">
                        <span>★</span>
                        <b className="font-semibold">{chef.starRating || "0"}</b>
                        <span className="text-gray-400">({chef.totalRatings || 0})</span>
                      </span>
                      <span className="w-px h-4 bg-gray-300" />
                      <span className="flex items-center gap-2">
                        <span>👨‍🍳</span>
                        <b className="font-semibold">{chef.experience || 0} Yrs</b>
                      </span>
                    </div>
                  </div>

                  {chef.isMasterChef && (
                    <span className="ml-auto pt-4 text-amber-500 font-semibold text-base whitespace-nowrap">
                      🏅 Master Chef
                    </span>
                  )}
                </div>

                {/* dashed line */}
                <div className="mx-6 border-t border-dashed border-gray-300" />

                {/* cuisines */}
                <div className="flex flex-wrap items-center gap-3 px-6 py-5 md:pr-[270px] min-h-[80px]">
                  {cuisines.map((c) => (
                    <span
                      key={c.name}
                      className="flex items-center gap-2 h-10 px-4 rounded-full bg-[#fff8f0] text-base text-gray-900"
                    >
                      <Medal silver={c.level === "silver"} />
                      {c.name}
                    </span>
                  ))}
                </div>

                {/* bottom right badge */}
                {cuisines.length > 0 && (
                  <div className="absolute right-0 bottom-0 bg-[#fff8f0] text-orange-500 text-xl font-medium px-6 py-4 rounded-tl-[26px]">
                    Expert in {expert} cuisine
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ChefDirectory;