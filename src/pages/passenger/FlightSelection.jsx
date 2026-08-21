import { Plane, ArrowLeft, Clock, MapPin, ArrowRight } from "lucide-react";

const flights = [
  {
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
  },
  {
    id: "6E 531",
    airline: "IndiGo",
    from: "Mumbai",
    fromCode: "BOM",
    to: "Bengaluru",
    toCode: "BLR",
    terminal: "T1",
    gate: "B14",
    time: "9:00 PM",
    status: "Boarding Soon",
  },
  {
    id: "SG 412",
    airline: "SpiceJet",
    from: "Delhi",
    fromCode: "DEL",
    to: "Goa",
    toCode: "GOI",
    terminal: "T3",
    gate: "C07",
    time: "7:45 PM",
    status: "On Time",
  },
];

function FlightSelection() {
  const selectFlight = (flight) => {
    localStorage.setItem("selectedFlight", JSON.stringify(flight));
    window.location.href = "/passenger";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => (window.location.href = "/")}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-10"
        >
          <ArrowLeft size={18} />
          Back to AeroGuide
        </button>

        <div className="mb-10">

          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-cyan-500/10">
              <Plane className="text-cyan-400" size={26} />
            </div>

            <span className="text-cyan-400 font-medium">
              Passenger Access
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold">
            Choose your demo flight
          </h1>

          <p className="text-slate-400 mt-4 max-w-2xl">
            Select a flight to explore the personalized AeroGuide passenger
            experience.
          </p>

        </div>

        {/* Flight Cards */}
        <div className="space-y-5">

          {flights.map((flight) => (
            <div
              key={flight.id}
              className="group border border-white/10 bg-white/5 rounded-3xl p-6 hover:bg-white/10 hover:border-cyan-400/30 transition"
            >

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Flight Info */}
                <div className="flex-1">

                  <div className="flex items-center justify-between mb-5">

                    <div>
                      <p className="text-sm text-slate-400">
                        {flight.airline}
                      </p>

                      <h2 className="text-xl font-bold mt-1">
                        {flight.id}
                      </h2>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm">
                      {flight.status}
                    </span>

                  </div>

                  {/* Route */}
                  <div className="flex items-center gap-5">

                    <div>
                      <p className="text-3xl font-bold">
                        {flight.fromCode}
                      </p>

                      <p className="text-sm text-slate-400">
                        {flight.from}
                      </p>
                    </div>

                    <div className="flex-1 flex items-center gap-3">

                      <div className="h-px bg-white/10 flex-1"></div>

                      <Plane
                        size={20}
                        className="text-cyan-400 rotate-90"
                      />

                      <div className="h-px bg-white/10 flex-1"></div>

                    </div>

                    <div>
                      <p className="text-3xl font-bold">
                        {flight.toCode}
                      </p>

                      <p className="text-sm text-slate-400">
                        {flight.to}
                      </p>
                    </div>

                  </div>

                </div>

                {/* Flight Details */}
                <div className="flex flex-wrap gap-3">

                  <div className="px-4 py-3 rounded-2xl bg-black/20">
                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                      <Clock size={14} />
                      Departure
                    </div>

                    <p className="font-semibold mt-1">
                      {flight.time}
                    </p>
                  </div>

                  <div className="px-4 py-3 rounded-2xl bg-black/20">
                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                      <MapPin size={14} />
                      Gate
                    </div>

                    <p className="font-semibold mt-1">
                      {flight.gate}
                    </p>
                  </div>

                </div>

                {/* Button */}
                <button
                  onClick={() => selectFlight(flight)}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition"
                >
                  Continue
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>

        {/* Demo Notice */}
        <div className="mt-8 p-4 rounded-2xl border border-cyan-400/10 bg-cyan-500/5 text-sm text-slate-400">
          <span className="text-cyan-400 font-medium">
            Demo Mode:
          </span>{" "}
          These flights are sample data created to demonstrate the AeroGuide
          passenger experience.
        </div>

      </div>

    </div>
  );
}

export default FlightSelection;