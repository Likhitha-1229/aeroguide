import { Plane, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10">
            <Plane className="text-cyan-400" size={26} />
          </div>

          <div>
            <h1 className="text-xl font-bold">AeroGuide</h1>
            <p className="text-xs text-slate-400">
              Navigate smarter. Travel easier.
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <span>About</span>
          <span>Features</span>
          <span>How it works</span>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-sm mb-6">
              <Sparkles size={16} />
              AI-Powered Airport Companion
            </div>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Navigate the airport
              <span className="text-cyan-400"> smarter.</span>
            </h2>

            <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
              AeroGuide brings airport navigation, flight updates,
              facilities, assistance, and AI-powered guidance into one
              simple digital companion.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <button
                onClick={() => (window.location.href = "/flights")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition"
              >
                Explore AeroGuide
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => (window.location.href = "/staff")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 transition"
              >
                <ShieldCheck size={18} />
                Staff Portal
              </button>

            </div>

          </div>

          {/* Right Side */}
          <div className="relative">

            <div className="absolute inset-0 bg-cyan-500/10 blur-3xl rounded-full"></div>

            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">

              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-sm text-slate-400">
                    Your Flight
                  </p>

                  <h3 className="text-2xl font-bold mt-1">
                    AI 247
                  </h3>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm">
                  On Time
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div className="p-4 rounded-2xl bg-black/20">
                  <p className="text-xs text-slate-500">
                    From
                  </p>

                  <p className="font-semibold mt-1">
                    Hyderabad
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/20">
                  <p className="text-xs text-slate-500">
                    To
                  </p>

                  <p className="font-semibold mt-1">
                    Delhi
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/20">
                  <p className="text-xs text-slate-500">
                    Terminal
                  </p>

                  <p className="font-semibold mt-1">
                    T2
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/20">
                  <p className="text-xs text-slate-500">
                    Gate
                  </p>

                  <p className="font-semibold mt-1">
                    A23
                  </p>
                </div>

              </div>

              <div className="mt-6 p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/10">

                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-sm text-slate-400">
                      Boarding
                    </p>

                    <p className="text-xl font-bold mt-1">
                      8:15 PM
                    </p>
                  </div>

                  <Plane className="text-cyan-400" size={32} />

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default LandingPage;