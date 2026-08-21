import {
  ArrowLeft,
  Search,
  Coffee,
  ShoppingBag,
  Toilet,
  Armchair,
  Wallet,
  HeartPulse,
  ShieldCheck,
  Accessibility,
  Luggage,
  MapPin,
  Clock,
} from "lucide-react";
import { useState, useEffect } from "react";

const services = [
  {
    name: "Sky Café",
    category: "Food",
    description: "Coffee, snacks and quick meals",
    location: "Terminal 2 · Level 1",
    distance: "2 min",
    icon: Coffee,
    status: "Open",
  },
  {
    name: "Airport Duty Free",
    category: "Shopping",
    description: "Travel essentials, cosmetics and gifts",
    location: "Terminal 2 · Departures",
    distance: "4 min",
    icon: ShoppingBag,
    status: "Open",
  },
  {
  name: "ATM",
  category: "Facilities",
  description: "Cash withdrawal and banking services",
  location: "Terminal 2 · Departures",
  distance: "4 min",
  icon: Wallet,
  status: "Open",
},
{
  name: "Drinking Water",
  category: "Facilities",
  description: "Free drinking water station",
  location: "Terminal 2 · Near Gate A21",
  distance: "2 min",
  icon: Coffee,
  status: "Available",
},
{
  name: "Elevator",
  category: "Facilities",
  description: "Accessible elevator between terminal levels",
  location: "Terminal 2 · Central Area",
  distance: "3 min",
  icon: Accessibility,
  status: "Available",
},
    {
  name: "Passenger Restroom",
  category: "Facilities",
  description: "Clean and accessible restroom facilities",
  location: "Terminal 2 · Near Gate A20",
  distance: "3 min",
  icon: Toilet,
  status: "Open",
  },
  {
    name: "Premium Lounge",
    category: "Lounge",
    description: "Relax, work and refresh before your flight",
    location: "Terminal 2 · Level 2",
    distance: "5 min",
    icon: Armchair,
    status: "Open",
  },
  {
    name: "Global Exchange",
    category: "Currency",
    description: "Foreign currency exchange services",
    location: "Terminal 2 · Arrivals",
    distance: "6 min",
    icon: Wallet,
    status: "Open",
  },
  {
    name: "Airport Medical Center",
    category: "Medical",
    description: "Medical assistance and first aid",
    location: "Terminal 2 · Level 1",
    distance: "5 min",
    icon: HeartPulse,
    status: "Available",
  },
  {
    name: "Security Help Desk",
    category: "Security",
    description: "Passenger security assistance",
    location: "Terminal 2 · Departures",
    distance: "3 min",
    icon: ShieldCheck,
    status: "Available",
  },
  {
    name: "Accessibility Center",
    category: "Accessibility",
    description: "Wheelchair and accessibility assistance",
    location: "Terminal 2 · Main Entrance",
    distance: "7 min",
    icon: Accessibility,
    status: "Available",
  },
  {
    name: "Baggage Assistance",
    category: "Baggage",
    description: "Help with baggage and lost items",
    location: "Terminal 2 · Baggage Area",
    distance: "8 min",
    icon: Luggage,
    status: "Open",
  },
];

const categories = [
  "All",
  "Food",
  "Shopping",
  "Restroom",
  "Lounge",
  "Currency",
  "Medical",
  "Security",
  "Accessibility",
  "Baggage",
];

function Services() {
  const [activeCategory, setActiveCategory] = useState("All");
const [search, setSearch] = useState("");

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");

  if (category === "Translator") {
    window.location.href = "/translator";
    return;
  }

  if (category) {
    setActiveCategory(category);
  }
}, []);

  const filteredServices = services.filter((service) => {
    const matchesCategory =
      activeCategory === "All" ||
      service.category === activeCategory;

    const matchesSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase()) ||
      service.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <button
            onClick={() => (window.location.href = "/passenger")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <div className="flex items-center gap-2">
            <MapPin
              size={20}
              className="text-cyan-400"
            />

            <span className="font-semibold">
              Airport Services
            </span>
          </div>

          <div className="hidden sm:block text-sm text-slate-500">
            Terminal 2
          </div>

        </div>

      </header>


      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Title */}
        <div className="mb-8">

          <p className="text-cyan-400 text-sm font-medium mb-2">
            EXPLORE TERMINAL
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            Everything you need, nearby.
          </h1>

          <p className="text-slate-400 mt-2">
            Find food, shopping, facilities and assistance around the airport.
          </p>

        </div>


        {/* Search */}
        <div className="relative mb-6">

          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            placeholder="Search airport services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-400/40 transition placeholder:text-slate-600"
          />

        </div>


        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm transition ${
                activeCategory === category
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>

          ))}

        </div>


        {/* Results */}
        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-xl font-bold">
              Available Services
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {filteredServices.length} facilities found
            </p>
          </div>

        </div>


        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {filteredServices.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.name}
                className="group rounded-3xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 hover:border-cyan-400/20 transition"
              >

                <div className="flex items-start justify-between">

                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center">

                    <Icon
                      size={23}
                      className="text-cyan-400"
                    />

                  </div>

                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400">
                    ● {service.status}
                  </span>

                </div>


                <h3 className="font-bold text-lg mt-5">
                  {service.name}
                </h3>

                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {service.description}
                </p>


                <div className="mt-5 space-y-2">

                  <div className="flex items-center gap-2 text-xs text-slate-500">

                    <MapPin size={14} />

                    {service.location}

                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">

                    <Clock size={14} />

                    {service.distance} walk

                  </div>

                </div>


                <button
  onClick={() => {
    const params = new URLSearchParams({
      destination: service.name,
      type: service.category,
      location: service.location,
      distance: service.distance,
    });

    window.location.href = `/navigation?${params.toString()}`;
  }}
  className="w-full mt-5 py-2.5 rounded-xl bg-white/5 hover:bg-cyan-500 hover:text-slate-950 text-sm font-medium transition"
>
  Navigate Here
</button>

              </div>

            );

          })}

        </div>


        {/* Empty State */}
        {filteredServices.length === 0 && (

          <div className="text-center py-20">

            <Search
              size={40}
              className="mx-auto text-slate-600"
            />

            <h3 className="text-lg font-semibold mt-4">
              No services found
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              Try searching for another facility.
            </p>

          </div>

        )}


        {/* Demo Information */}
        <div className="mt-10 p-5 rounded-2xl border border-cyan-400/10 bg-cyan-500/5">

          <p className="text-xs text-cyan-400 font-medium">
            AEROGUIDE DEMO
          </p>

          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Facility information shown here represents a demonstration
            dataset. In a real airport deployment, this information could
            be connected to the airport's facility management system for
            live availability and operating hours.
          </p>

        </div>

      </main>

    </div>
  );
}

export default Services;