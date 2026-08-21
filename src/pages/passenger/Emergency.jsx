import {
  AlertTriangle,
  ArrowLeft,
  HeartPulse,
  ShieldAlert,
  Accessibility,
  HelpCircle,
  Search,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

function Emergency() {
  const emergencyOptions = [
    {
      title: "Medical Emergency",
      description: "Get immediate medical assistance",
      icon: HeartPulse,
      color: "red",
    },
    {
      title: "Security Assistance",
      description: "Report a security concern",
      icon: ShieldAlert,
      color: "orange",
    },
    {
      title: "Accessibility Assistance",
      description: "Request wheelchair or accessibility support",
      icon: Accessibility,
      color: "cyan",
    },
    {
      title: "Airport Help Center",
      description: "Get help from airport staff",
      icon: HelpCircle,
      color: "violet",
    },
    {
      title: "Lost & Found",
      description: "Report or find a lost item",
      icon: Search,
      color: "yellow",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">

        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">

          <button
            onClick={() =>
              (window.location.href = "/passenger")
            }
            className="p-2 rounded-xl hover:bg-white/10 transition"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="font-bold text-lg">
              Emergency & Assistance
            </h1>

            <p className="text-xs text-slate-500">
              AeroGuide Passenger Support
            </p>
          </div>

        </div>

      </header>


      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* Emergency Banner */}
        <div className="rounded-3xl border border-red-400/20 bg-red-500/5 p-6 md:p-8 mb-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

            <div className="flex items-start gap-4">

              <div className="p-4 rounded-2xl bg-red-500/10">

                <AlertTriangle
                  className="text-red-400"
                  size={30}
                />

              </div>

              <div>

                <p className="text-red-400 text-sm font-semibold">
                  NEED IMMEDIATE HELP?
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  Emergency Assistance
                </h2>

                <p className="text-slate-400 text-sm mt-2 max-w-xl">
                  For urgent situations, contact airport
                  emergency services immediately.
                </p>

              </div>

            </div>


            <button
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-semibold transition"
            >

              <Phone size={18} />

              Emergency Help

            </button>

          </div>

        </div>


        {/* Assistance Options */}
        <section>

          <h3 className="text-xl font-bold mb-2">
            Assistance Services
          </h3>

          <p className="text-sm text-slate-400 mb-6">
            Choose the type of assistance you need.
          </p>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {emergencyOptions.map((option) => {

              const Icon = option.icon;

              return (

                <button
                  key={option.title}
                  className="text-left p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition group"
                >

                  <div className="flex items-start justify-between">

                    <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center">

                      <Icon
                        size={22}
                        className="text-cyan-400"
                      />

                    </div>

                    <ArrowRight
                      size={18}
                      className="text-slate-600 group-hover:text-cyan-400 transition"
                    />

                  </div>


                  <h4 className="font-semibold mt-5">
                    {option.title}
                  </h4>

                  <p className="text-sm text-slate-400 mt-2">
                    {option.description}
                  </p>

                </button>

              );

            })}

          </div>

        </section>


        {/* Help Center */}
        <section className="mt-10">

          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/5 p-6">

            <div className="flex items-start gap-4">

              <div className="p-3 rounded-xl bg-cyan-500/10">

                <MapPin
                  className="text-cyan-400"
                  size={24}
                />

              </div>

              <div>

                <h3 className="font-bold">
                  Nearest Help Center
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  Terminal 2 · Ground Floor
                </p>

                <button
                  onClick={() =>
                    (window.location.href = "/navigation")
                  }
                  className="mt-4 flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                >

                  Navigate to Help Center

                  <ArrowRight size={16} />

                </button>

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Emergency;