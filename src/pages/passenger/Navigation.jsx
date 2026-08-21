import {
  ArrowLeft,
  Navigation as NavigationIcon,
  Plane,
  MapPin,
  Coffee,
  ShoppingBag,
  HeartPulse,
  Armchair,
  Wallet,
  Toilet,
  ShieldCheck,
  Clock,
  Accessibility,
  Luggage,
} from "lucide-react";
import { useEffect, useState } from "react";

const locations = [
  {
    name: "Security Checkpoint",
    type: "Security",
    icon: ShieldCheck,
    x: "28%",
    y: "48%",
    distance: "3 min",
  },
  {
    name: "Passenger Restroom",
    type: "Facilities",
    icon: Toilet,
    x: "58%",
    y: "65%",
    distance: "3 min",
  },
  {
    name: "Sky Café",
    type: "Food",
    icon: Coffee,
    x: "42%",
    y: "27%",
    distance: "2 min",
  },
  {
    name: "Airport Duty Free",
    type: "Shopping",
    icon: ShoppingBag,
    x: "70%",
    y: "58%",
    distance: "4 min",
  },
  {
    name: "Airport Medical Center",
    type: "Medical",
    icon: HeartPulse,
    x: "22%",
    y: "72%",
    distance: "5 min",
  },
  {
    name: "Premium Lounge",
    type: "Lounge",
    icon: Armchair,
    x: "48%",
    y: "78%",
    distance: "5 min",
  },
  {
    name: "Global Exchange",
    type: "Currency",
    icon: Wallet,
    x: "80%",
    y: "70%",
    distance: "6 min",
  },
  {
    name: "ATM",
    type: "Facilities",
    icon: Wallet,
    x: "82%",
    y: "42%",
    distance: "4 min",
  },
  {
    name: "Drinking Water",
    type: "Facilities",
    icon: Coffee,
    x: "62%",
    y: "30%",
    distance: "2 min",
  },
  {
    name: "Elevator",
    type: "Facilities",
    icon: Accessibility,
    x: "35%",
    y: "65%",
    distance: "3 min",
  },
  {
    name: "Accessibility Center",
    type: "Accessibility",
    icon: Accessibility,
    x: "18%",
    y: "30%",
    distance: "7 min",
  },
  {
    name: "Baggage Assistance",
    type: "Baggage",
    icon: Luggage,
    x: "25%",
    y: "60%",
    distance: "8 min",
  },
];

function Navigation() {
  // -----------------------------
  // Get selected flight
  // -----------------------------
  const storedFlight = localStorage.getItem("selectedFlight");

  const flight = storedFlight
    ? JSON.parse(storedFlight)
    : {
        id: "AI 247",
        airline: "Air India",
        from: "Hyderabad",
        fromCode: "HYD",
        to: "Delhi",
        toCode: "DEL",
        terminal: "T2",
        gate: "A23",
        time: "8:15 PM",
        status: "On Time",
      };

  // -----------------------------
  // Read destination from URL
  // -----------------------------
  const [destination, setDestination] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const destinationName = params.get("destination");
    const category = params.get("category");

    if (destinationName) {
      const foundLocation = locations.find(
        (location) =>
          location.name.toLowerCase() ===
          destinationName.toLowerCase()
      );

      if (foundLocation) {
        setDestination(foundLocation);
      } else {
        // If the exact service isn't in the map,
        // create a generic destination.
        setDestination({
          name: destinationName,
          type: category || "Airport Service",
          icon: MapPin,
          x: "60%",
          y: "40%",
          distance: "5 min",
        });
      }
    } else {
      // Default destination = flight gate
      setDestination({
        name: `Gate ${flight.gate}`,
        type: "Your Gate",
        icon: Plane,
        x: "72%",
        y: "25%",
        distance: "6 min",
      });
    }
  }, [flight.gate]);

  // -----------------------------
  // Loading state
  // -----------------------------
  if (!destination) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-slate-400">
          Loading navigation...
        </p>
      </div>
    );
  }

  const DestinationIcon = destination.icon;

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

            <NavigationIcon
              size={20}
              className="text-cyan-400"
            />

            <span className="font-semibold">
              Airport Navigation
            </span>

          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">

            <Clock size={15} />

            Estimated walking time: {destination.distance}

          </div>

        </div>

      </header>


      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Title */}
        <div className="mb-8">

          <p className="text-cyan-400 text-sm font-medium mb-2">
            {flight.terminal}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            Find your way around
          </h1>

          <p className="text-slate-400 mt-2">
            Navigate to your selected airport destination.
          </p>

        </div>


        {/* Current Flight */}
        <div className="mb-6 rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-5">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="p-3 rounded-xl bg-cyan-500/10">

                <Plane
                  className="text-cyan-400"
                  size={22}
                />

              </div>

              <div>

                <p className="text-xs text-slate-500">
                  YOUR FLIGHT
                </p>

                <p className="font-bold">
                  {flight.id}
                </p>

              </div>

            </div>


            <div className="flex items-center gap-3">

              <div>

                <p className="text-xs text-slate-500">
                  {flight.fromCode}
                </p>

                <p className="text-sm">
                  {flight.from}
                </p>

              </div>

              <span className="text-cyan-400">
                →
              </span>

              <div>

                <p className="text-xs text-slate-500">
                  {flight.toCode}
                </p>

                <p className="text-sm">
                  {flight.to}
                </p>

              </div>

            </div>

          </div>

        </div>


        <div className="grid lg:grid-cols-3 gap-6">

          {/* MAP */}
          <div className="lg:col-span-2">

            <div className="relative h-[600px] rounded-3xl border border-white/10 bg-slate-900 overflow-hidden">

              {/* Map grid */}
              <div className="absolute inset-0 opacity-30">

                <div className="absolute top-[20%] left-0 right-0 h-px bg-cyan-400/20" />

                <div className="absolute top-[40%] left-0 right-0 h-px bg-cyan-400/20" />

                <div className="absolute top-[60%] left-0 right-0 h-px bg-cyan-400/20" />

                <div className="absolute top-[80%] left-0 right-0 h-px bg-cyan-400/20" />

                <div className="absolute left-[20%] top-0 bottom-0 w-px bg-cyan-400/20" />

                <div className="absolute left-[40%] top-0 bottom-0 w-px bg-cyan-400/20" />

                <div className="absolute left-[60%] top-0 bottom-0 w-px bg-cyan-400/20" />

                <div className="absolute left-[80%] top-0 bottom-0 w-px bg-cyan-400/20" />

              </div>


              {/* Terminal */}
              <div className="absolute left-[10%] right-[10%] top-[15%] bottom-[15%] border border-cyan-400/20 rounded-[40px]" />


              {/* Current Location */}
              <div
                className="absolute"
                style={{
                  left: "15%",
                  top: "48%",
                }}
              >

                <div className="relative">

                  <div className="absolute inset-0 w-12 h-12 bg-cyan-400/30 rounded-full animate-ping" />

                  <div className="relative w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">

                    <MapPin
                      size={22}
                      className="text-slate-950"
                    />

                  </div>

                </div>

                <p className="text-xs font-semibold mt-2 whitespace-nowrap">
                  You are here
                </p>

              </div>


              {/* Route line */}
              <div
                className="absolute h-1 bg-cyan-400/60 origin-left"
                style={{
                  left: "18%",
                  top: "50%",
                  width: "58%",
                  transform: "rotate(-17deg)",
                }}
              />


              {/* SELECTED DESTINATION */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: destination.x,
                  top: destination.y,
                }}
              >

                <div className="relative">

                  <div className="absolute inset-0 w-14 h-14 bg-cyan-400/20 rounded-xl animate-ping" />

                  <div className="relative w-14 h-14 rounded-xl bg-cyan-500 border border-cyan-300 flex items-center justify-center shadow-lg shadow-cyan-500/40">

                    <DestinationIcon
                      size={23}
                      className="text-slate-950"
                    />

                  </div>

                </div>

                <p className="text-xs font-bold text-cyan-400 mt-2 whitespace-nowrap">
                  {destination.name}
                </p>

              </div>


              {/* All other locations */}
              {locations
                .filter(
                  (location) =>
                    location.name !== destination.name
                )
                .map((location) => {

                  const Icon = location.icon;

                  return (
                    <div
                      key={location.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                      style={{
                        left: location.x,
                        top: location.y,
                      }}
                    >

                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-slate-700 transition">

                        <Icon
                          size={19}
                          className="text-cyan-400"
                        />

                      </div>

                      <div className="absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-2 rounded-lg bg-slate-800 border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none z-20">

                        <p className="text-xs text-slate-400">
                          {location.type}
                        </p>

                        <p className="text-sm font-medium">
                          {location.name}
                        </p>

                      </div>

                    </div>
                  );
                })}


              {/* Map label */}
              <div className="absolute bottom-5 left-5 px-4 py-3 rounded-xl bg-black/50 backdrop-blur border border-white/10">

                <div className="flex items-center gap-2">

                  <div className="w-2 h-2 rounded-full bg-cyan-400" />

                  <span className="text-xs text-slate-300">
                    Route to {destination.name}
                  </span>

                </div>

              </div>

            </div>

          </div>


          {/* RIGHT PANEL */}
          <div className="space-y-5">

            {/* Destination */}
            <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/5 p-6">

              <p className="text-sm text-slate-400">
                Your Destination
              </p>

              <div className="flex items-center gap-3 mt-3">

                <div className="p-3 rounded-xl bg-cyan-500/10">

                  <DestinationIcon
                    className="text-cyan-400"
                    size={24}
                  />

                </div>

                <div>

                  <h2 className="text-xl font-bold">
                    {destination.name}
                  </h2>

                  <p className="text-sm text-slate-400">
                    {destination.type} · {flight.terminal}
                  </p>

                </div>

              </div>


              <div className="flex items-center gap-2 mt-5 text-sm">

                <Clock
                  size={16}
                  className="text-cyan-400"
                />

                Approximately {destination.distance} walk

              </div>


              <button
                onClick={() => {
                  alert(
                    `Navigation started to ${destination.name}`
                  );
                }}
                className="w-full mt-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition"
              >
                Start Navigation
              </button>

            </div>


            {/* Nearby */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

              <h3 className="font-bold text-lg mb-5">
                Nearby
              </h3>

              <div className="space-y-4">

                <div className="flex items-center gap-3">

                  <Coffee
                    size={18}
                    className="text-amber-400"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Sky Café
                    </p>

                    <p className="text-xs text-slate-500">
                      2 min walk
                    </p>
                  </div>

                </div>


                <div className="flex items-center gap-3">

                  <Toilet
                    size={18}
                    className="text-slate-300"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Passenger Restroom
                    </p>

                    <p className="text-xs text-slate-500">
                      3 min walk
                    </p>
                  </div>

                </div>


                <div className="flex items-center gap-3">

                  <ShoppingBag
                    size={18}
                    className="text-violet-400"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Airport Duty Free
                    </p>

                    <p className="text-xs text-slate-500">
                      4 min walk
                    </p>
                  </div>

                </div>


                <div className="flex items-center gap-3">

                  <HeartPulse
                    size={18}
                    className="text-red-400"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Airport Medical Center
                    </p>

                    <p className="text-xs text-slate-500">
                      5 min walk
                    </p>
                  </div>

                </div>

              </div>

            </div>


            {/* Demo Note */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">

              <p className="text-xs text-slate-500">
                DEMO NAVIGATION
              </p>

              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                This interactive map demonstrates AeroGuide's
                indoor airport navigation concept. Real deployment
                can integrate airport mapping and indoor positioning
                services.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Navigation;