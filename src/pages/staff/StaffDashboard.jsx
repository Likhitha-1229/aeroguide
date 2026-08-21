import {
  Plane,
  Users,
  AlertTriangle,
  MessageSquare,
  MapPin,
  Activity,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

function StaffDashboard() {
  const stats = [
    {
      title: "Passengers Today",
      value: "2,486",
      icon: Users,
      description: "+8.4% from yesterday",
    },
    {
      title: "Active Requests",
      value: "18",
      icon: MessageSquare,
      description: "Needs attention",
    },
    {
      title: "Emergency Alerts",
      value: "2",
      icon: AlertTriangle,
      description: "Under monitoring",
    },
    {
      title: "Terminal Status",
      value: "Normal",
      icon: Activity,
      description: "All systems operational",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="p-2 rounded-xl bg-cyan-500/10">
              <Plane
                size={24}
                className="text-cyan-400"
              />
            </div>

            <div>

              <h1 className="font-bold text-lg">
                AeroGuide
              </h1>

              <p className="text-xs text-slate-500">
                Airport Staff Portal
              </p>

            </div>

          </div>


          <div className="flex items-center gap-3">

            <span className="hidden sm:block text-sm text-slate-400">
              Staff
            </span>

            <div className="w-9 h-9 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-300 font-semibold">
              S
            </div>

          </div>

        </div>

      </header>


      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Welcome */}
        <section className="mb-8">

          <p className="text-cyan-400 text-sm font-medium mb-2">
            STAFF CONTROL CENTER
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Airport Operations Dashboard
          </h2>

          <p className="text-slate-400 mt-2">
            Monitor passengers, requests, facilities and
            airport operations from one place.
          </p>

        </section>


        {/* Statistics */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

          {stats.map((stat) => {

            const Icon = stat.icon;

            return (

              <div
                key={stat.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >

                <div className="flex items-start justify-between">

                  <div>

                    <p className="text-sm text-slate-400">
                      {stat.title}
                    </p>

                    <p className="text-3xl font-bold mt-2">
                      {stat.value}
                    </p>

                  </div>

                  <div className="p-3 rounded-xl bg-cyan-500/10">

                    <Icon
                      size={21}
                      className="text-cyan-400"
                    />

                  </div>

                </div>

                <p className="text-xs text-slate-500 mt-3">
                  {stat.description}
                </p>

              </div>

            );

          })}

        </section>


        {/* Quick Actions */}
        <section className="mb-10">

          <div className="mb-5">

            <h3 className="text-xl font-bold">
              Staff Operations
            </h3>

            <p className="text-sm text-slate-400 mt-1">
              Quickly access important airport operations.
            </p>

          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">


            {/* Passenger Assistance */}
            <button
              className="text-left rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
            >

              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">

                <Users
                  size={22}
                  className="text-cyan-400"
                />

              </div>

              <h4 className="font-semibold">
                Passenger Assistance
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                View passengers requiring assistance
                and accessibility support.
              </p>

              <div className="flex items-center gap-1 text-xs text-cyan-400 mt-4">

                Open

                <ArrowRight size={14} />

              </div>

            </button>


            {/* Complaints */}
            <button
              className="text-left rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
            >

              <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">

                <MessageSquare
                  size={22}
                  className="text-amber-400"
                />

              </div>

              <h4 className="font-semibold">
                Complaints & Requests
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                Review passenger complaints and
                service requests.
              </p>

              <div className="flex items-center gap-1 text-xs text-amber-400 mt-4">

                View Requests

                <ArrowRight size={14} />

              </div>

            </button>


            {/* Emergency */}
            <button
              className="text-left rounded-2xl border border-red-400/20 bg-red-500/5 p-5 hover:bg-red-500/10 transition"
            >

              <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">

                <AlertTriangle
                  size={22}
                  className="text-red-400"
                />

              </div>

              <h4 className="font-semibold">
                Emergency Alerts
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                Monitor emergency situations and
                active assistance requests.
              </p>

              <div className="flex items-center gap-1 text-xs text-red-400 mt-4">

                2 Active Alerts

                <ArrowRight size={14} />

              </div>

            </button>


            {/* Terminal */}
            <button
              className="text-left rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
            >

              <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">

                <MapPin
                  size={22}
                  className="text-violet-400"
                />

              </div>

              <h4 className="font-semibold">
                Terminal Status
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                Monitor gates, facilities and
                terminal conditions.
              </p>

              <div className="flex items-center gap-1 text-xs text-violet-400 mt-4">

                View Terminal

                <ArrowRight size={14} />

              </div>

            </button>


            {/* Flight Operations */}
            <button
              className="text-left rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
            >

              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">

                <Plane
                  size={22}
                  className="text-emerald-400"
                />

              </div>

              <h4 className="font-semibold">
                Flight Operations
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                Monitor flight schedules, gates and
                boarding status.
              </p>

              <div className="flex items-center gap-1 text-xs text-emerald-400 mt-4">

                View Flights

                <ArrowRight size={14} />

              </div>

            </button>


            {/* Security */}
            <button
              className="text-left rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
            >

              <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">

                <ShieldCheck
                  size={22}
                  className="text-blue-400"
                />

              </div>

              <h4 className="font-semibold">
                Security & Safety
              </h4>

              <p className="text-sm text-slate-400 mt-2">
                Monitor security-related incidents
                and safety notifications.
              </p>

              <div className="flex items-center gap-1 text-xs text-blue-400 mt-4">

                Open Security

                <ArrowRight size={14} />

              </div>

            </button>

          </div>

        </section>


        {/* System Status */}
        <section>

          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-5">

            <div className="flex items-center gap-3">

              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>

              <div>

                <h4 className="font-semibold">
                  AeroGuide Systems Operational
                </h4>

                <p className="text-sm text-slate-400 mt-1">
                  Passenger services, navigation and airport
                  assistance systems are currently operational.
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default StaffDashboard;