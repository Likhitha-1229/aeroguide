import {
  Plane,
  Navigation,
  Utensils,
  ShoppingBag,
  MapPin,
  Clock,
  Bot,
  AlertTriangle,
  Coffee,
  HeartPulse,
  Wallet,
  Languages,
  Armchair,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Navigation",
    description: "Find your gate and get directions",
    icon: Navigation,
    path: "/navigation",
  },
  {
    title: "Food & Dining",
    description: "Discover restaurants and cafés",
    icon: Utensils,
    path: "/services?category=Food",
  },
  {
    title: "Shopping",
    description: "Explore airport stores",
    icon: ShoppingBag,
    path: "/services?category=Shopping",
  },
  {
    title: "Facilities",
    description: "Restrooms, ATMs and more",
    icon: MapPin,
    path: "/services?category=Facilities",
  },
  {
    title: "Lounges",
    description: "Find comfortable airport lounges",
    icon: Armchair,
    path: "/services?category=Lounge",
  },
  {
    title: "Currency Exchange",
    description: "Find nearby exchange counters",
    icon: Wallet,
    path: "/services?category=Currency",
  },
  {
  title: "Translator",
  description: "Translate phrases while travelling",
  icon: Languages,
  path: "/translator",
},
  {
    title: "Medical",
    description: "Find medical assistance",
    icon: HeartPulse,
    path: "/services?category=Medical",
  },
];

function PassengerDashboard() {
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

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Top Navigation */}
      <nav className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="p-2 rounded-xl bg-cyan-500/10">
              <Plane className="text-cyan-400" size={24} />
            </div>

            <div>
              <h1 className="font-bold text-lg">
                AeroGuide
              </h1>

              <p className="text-xs text-slate-500">
                Passenger Companion
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <span className="hidden sm:block text-sm text-slate-400">
              Welcome, Passenger
            </span>

            <div className="w-9 h-9 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300 font-semibold">
              P
            </div>

          </div>

        </div>

      </nav>


      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Flight Status */}
<div className="mb-8">

  <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-slate-900 p-6 md:p-8">

    {/* Top Row */}
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

      <div>

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center">

            <Plane
              size={22}
              className="text-cyan-400"
            />

          </div>

          <div>

            <p className="text-xs text-slate-500 uppercase tracking-wider">
              Your Flight
            </p>

           <h2 className="text-2xl font-bold">
              {flight.id}
            </h2>

          </div>

        </div>

      </div>


      {/* Status */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 w-fit">

        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>

        <span className="text-sm font-semibold">
           {flight.status}
        </span>

      </div>

    </div>


    {/* Route */}
    <div className="mt-8 flex items-center gap-4">

      <div>

        <p className="text-2xl font-bold">
           {flight.fromCode}
        </p>

        <p className="text-xs text-slate-500 mt-1">
           {flight.from}
        </p>

      </div>


      <div className="flex-1 flex items-center gap-3">

        <div className="h-px flex-1 bg-white/10"></div>

        <Plane
          size={20}
          className="text-cyan-400"
        />

        <div className="h-px flex-1 bg-white/10"></div>

      </div>


      <div className="text-right">

        <p className="text-2xl font-bold">
           {flight.toCode}
        </p>

        <p className="text-xs text-slate-500 mt-1">
           {flight.to}
        </p>

      </div>

    </div>


    {/* Flight Details */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

      <div className="rounded-2xl bg-black/20 p-4">

        <p className="text-xs text-slate-500">
          Gate
        </p>

        <p className="text-lg font-bold mt-1">
           {flight.gate}
        </p>

      </div>


      <div className="rounded-2xl bg-black/20 p-4">

        <p className="text-xs text-slate-500">
          Terminal
        </p>

        <p className="text-lg font-bold mt-1">
           {flight.terminal}
        </p>

      </div>


      <div className="rounded-2xl bg-black/20 p-4">

        <p className="text-xs text-slate-500">
          Boarding
        </p>

        <p className="text-lg font-bold mt-1">
          10:05 AM
        </p>

      </div>


      <div className="rounded-2xl bg-black/20 p-4">

        <p className="text-xs text-slate-500">
          Seat
        </p>

        <p className="text-lg font-bold mt-1">
          18A
        </p>

      </div>

    </div>


    {/* Boarding Message */}
    <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

      <div>

        <p className="text-sm text-slate-400">
          Boarding begins in
        </p>

        <p className="text-xl font-bold text-cyan-400 mt-1">
          28 minutes
        </p>

      </div>


      <button
        onClick={() => (window.location.href = "/navigation")}
        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition"
      >

        <Navigation
          size={18}
        />

        Navigate to Gate {flight.gate}

      </button>

    </div>

  </div>

</div>


        {/* Welcome */}
        <div className="mb-8">

          <p className="text-cyan-400 text-sm font-medium mb-2">
            GOOD EVENING
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Welcome to AeroGuide!
          </h2>

          <p className="text-slate-400 mt-2">
            Everything you need for a smoother airport journey.
          </p>

        </div>

        {/* Updates */}
        <section className="mb-10">

          <div className="flex items-center justify-between mb-4">

            <h3 className="text-xl font-bold">
              Flight Updates
            </h3>

            <span className="text-xs text-slate-500">
              Updated just now
            </span>

          </div>


          <div className="rounded-2xl border border-emerald-400/10 bg-emerald-500/5 p-5 flex gap-4">

            <div className="p-3 rounded-xl bg-emerald-500/10 h-fit">
              <Clock className="text-emerald-400" size={22} />
            </div>

            <div>

              <h4 className="font-semibold">
                  {flight.id} is {flight.status}
              </h4>

              <p className="text-sm text-slate-400 mt-1">
                  Your flight from {flight.from} to {flight.to} is currently {flight.status.toLowerCase()}.
                  Please proceed to Gate {flight.gate} and be ready for boarding.
                </p>

            </div>

          </div>

        </section>


        {/* AI Assistant */}
        <section className="mb-10">

          <div className="rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/5 p-6">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

              <div className="flex items-start gap-4">

                <div className="p-3 rounded-2xl bg-violet-500/10">
                  <Bot className="text-violet-400" size={28} />
                </div>

                <div>

                  <p className="text-violet-400 text-sm font-medium">
                    AI ASSISTANT
                  </p>

                  <h3 className="text-xl font-bold mt-1">
                    Need help navigating the airport?
                  </h3>

                  <p className="text-slate-400 text-sm mt-2">
                    Ask AeroGuide anything about your flight,
                    airport facilities or boarding.
                  </p>

                </div>

              </div>

              <button
                onClick={() => (window.location.href = "/ai-assistant")}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 transition font-medium"
              >

                Ask AeroGuide

                <ArrowRight size={17} />

              </button>

            </div>

          </div>

        </section>


        {/* Services */}
        <section>

          <div className="mb-5">

            <h3 className="text-xl font-bold">
              Airport Services
            </h3>

            <p className="text-sm text-slate-400 mt-1">
              Everything you need during your airport journey.
            </p>

          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {services.map((service) => {

              const Icon = service.icon;

              return (
                <button
                  key={service.title}
                  onClick={() => (window.location.href = service.path)}
                  className="text-left p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-400/20 transition group"
                >

                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">

                    <Icon
                      size={22}
                      className="text-cyan-400"
                    />

                  </div>

                  <h4 className="font-semibold">
                    {service.title}
                  </h4>

                  <p className="text-sm text-slate-400 mt-2">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-1 text-xs text-cyan-400 mt-4 opacity-0 group-hover:opacity-100 transition">

                    Explore

                    <ArrowRight size={13} />

                  </div>

                </button>
              );

            })}

          </div>

        </section>


        {/* Emergency */}
        <section className="mt-10">

          <button
            onClick={() => (window.location.href = "/emergency")}
            className="w-full flex items-center justify-between gap-4 p-5 rounded-2xl border border-red-400/20 bg-red-500/5 hover:bg-red-500/10 transition"
          >

            <div className="flex items-center gap-4">

              <div className="p-3 rounded-xl bg-red-500/10">

                <AlertTriangle
                  className="text-red-400"
                  size={24}
                />

              </div>

              <div className="text-left">

                <h4 className="font-semibold">
                  Emergency & Assistance
                </h4>

                <p className="text-sm text-slate-400 mt-1">
                  Need medical, security or accessibility assistance?
                </p>

              </div>

            </div>

            <ArrowRight
              className="text-red-400"
              size={20}
            />

          </button>

        </section>

      </main>

    </div>
  );
}

export default PassengerDashboard;