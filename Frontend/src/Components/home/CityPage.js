import React from "react";
import { Link, useParams } from "react-router-dom";

const allCities = [
  "Gurugram", "Delhi", "Bengaluru", "Mumbai",
  "Greater Noida", "Noida", "Faridabad", "Ghaziabad",
];

const occasions = [
  { title: "Pooja Prasad", desc: "Hire a chef for prasad preparation" },
  { title: "Kitty Party", desc: "Hire a chef for kitty parties" },
  { title: "Inviting Guests", desc: "Book a chef for hosting guests" },
  { title: "Romantic Dinner", desc: "Private chef for a romantic dinner" },
  { title: "Birthday Party", desc: "Hire a chef for birthday parties" },
  { title: "Anniversary", desc: "Book a chef for your anniversary" },
  { title: "House Party", desc: "Hire a party chef at home" },
];

const toSlug = (name) => name.toLowerCase().replace(/\s+/g, "-");
const toName = (slug) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());

const CityPage = () => {
  const { cityName } = useParams();
  const city = toName(cityName);

  return (
    <div className="bg-[#fffdfa]">
      {/* Hero */}
      <section className="px-5 md:px-[135px] py-16 bg-orange-50">
        <p className="text-sm text-gray-500">
          <Link to="/">Home</Link> / City / {city}
        </p>
        <p className="text-orange-500 font-semibold mt-6">We are serving you</p>
        <h1 className="text-4xl md:text-5xl font-bold text-black mt-2">
          Home Chefs in {city}
        </h1>
        <p className="text-lg text-gray-600 mt-4 max-w-2xl">
          Book a professional chef in {city} for parties, gatherings and
          special occasions. Tell us your guest count and the dishes you want,
          and we bring a custom menu cooked fresh in your kitchen.
        </p>
      </section>

      {/* Book by occasion */}
      <section className="px-5 md:px-[135px] py-14">
        <p className="text-orange-500 font-semibold tracking-widest text-sm">
          CURATED CHEF EXPERIENCE
        </p>
        <h2 className="text-3xl font-bold text-black mt-2">
          Restaurant-Style Service in {city}
        </h2>

        <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-6 max-w-xl">
          <h3 className="text-xl font-semibold">Book by Occasion in {city}</h3>
          <p className="text-gray-500">A chef for every gathering</p>
          <ul className="mt-4 space-y-1 text-gray-700">
            <li>✔ Perfect for parties, guests, and celebrations</li>
            <li>✔ A spread of dishes cooked fresh at your home</li>
            <li>✔ Pick your date and time, book in advance</li>
          </ul>
          <div className="mt-5 flex items-center justify-between">
            <span className="font-bold">From ₹1999</span>
            <button className="bg-orange-500 text-white px-5 py-2 rounded-lg">
              Know More
            </button>
          </div>
        </div>
      </section>

      {/* Home cook service */}
      <section className="px-5 md:px-[135px] py-10">
        <p className="text-sm text-gray-500">
          Available only on the app, starting from ₹499
        </p>
        <h2 className="text-3xl font-bold text-black mt-1">
          Home Cook Service in {city}
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl">
          Trained cooks who prepare fresh meals in your kitchen while keeping
          your cooking space tidy.
        </p>
        <button className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">
          Download App
        </button>
      </section>

      {/* Occasions */}
      <section className="px-5 md:px-[135px] py-14">
        <h2 className="text-3xl font-bold text-black">
          When can I use this service?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {occasions.map((o) => (
            <div
              key={o.title}
              className="bg-white border border-gray-200 rounded-xl p-5"
            >
              <h3 className="font-semibold text-lg">{o.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other cities */}
      <section className="px-5 md:px-[135px] py-14">
        <h2 className="text-3xl font-bold text-black">ChefKart in Other Cities</h2>
        <div className="flex flex-wrap gap-3 mt-6">
          {allCities
            .filter((c) => toSlug(c) !== cityName)
            .map((c) => (
              <Link
                key={c}
                to={`/city/${toSlug(c)}`}
                className="px-5 py-2 border border-gray-300 rounded-full bg-white hover:shadow"
              >
                {c}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
};

export default CityPage;