import React from "react";

const cities = [
  { name: "Gurugram", chefs: 1777 },
  { name: "Delhi", chefs: 254 },
  { name: "Bengaluru", chefs: 75 },
  { name: "Mumbai", chefs: 52 },
  { name: "Greater Noida", chefs: 4 },
  { name: "Noida", chefs: 82 },
  { name: "Faridabad", chefs: 3 },
  { name: "Ghaziabad", chefs: 5 },
];

const CitiesSection = () => {
  return (
    <section className="bg-[#fffdfa] px-5 md:px-[135px] py-20">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            Now serving {cities.length} cities
          </h2>
          <p className="text-xl text-gray-500 mt-2">
            Pick your city to see available services
          </p>
        </div>
        <button className="bg-green-50 text-green-700 font-semibold px-6 py-3 rounded-full">
          Auto Detect My Location
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {cities.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-5 cursor-pointer hover:shadow-md"
          >
            <div>
              <h3 className="text-xl font-semibold text-black">{c.name}</h3>
              <span className="text-sm text-gray-500">
                {c.chefs.toLocaleString("en-IN")} Chefs
              </span>
            </div>
            <span className="text-gray-400 text-xl">›</span>
          </div>
        ))}
      </div>

      <button className="block mx-auto mt-10 px-14 py-4 border border-orange-300 bg-orange-50 text-orange-500 font-bold text-xl rounded-xl">
        Check if we serve your city
      </button>
    </section>
  );
};

export default CitiesSection;