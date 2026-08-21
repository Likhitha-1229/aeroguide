import { useState } from "react";
import {
  Bot,
  ArrowLeft,
  Send,
  Sparkles,
  MapPin,
  Utensils,
  Plane,
  HeartPulse,
} from "lucide-react";

function AIAssistant() {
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

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I'm AeroGuide AI. How can I help you at the airport?",
    },
  ]);

  const suggestions = [
    {
      text: "How do I board my flight?",
      icon: Plane,
    },
    {
      text: "Where is the nearest restroom?",
      icon: MapPin,
    },
    {
      text: "Where can I find food?",
      icon: Utensils,
    },
    {
      text: "I need medical assistance",
      icon: HeartPulse,
    },
  ];

  // ==============================
  // AI RESPONSE FUNCTION
  // ==============================

  const getAIResponse = (text) => {
    const lowerText = text.toLowerCase();

    // Flight details
    if (
      lowerText.includes("my flight") ||
      lowerText.includes("flight details") ||
      lowerText.includes("which flight") ||
      lowerText.includes("flight number")
    ) {
      return {
        text: `Your flight is ${flight.id} from ${flight.from} (${flight.fromCode}) to ${flight.to} (${flight.toCode}). It is currently ${flight.status}. Your departure time is ${flight.time}, Terminal ${flight.terminal}, Gate ${flight.gate}.`,
      };
    }

    // Gate
    if (
      lowerText.includes("what gate") ||
      lowerText.includes("my gate") ||
      lowerText.includes("gate number")
    ) {
      return {
        text: `Your assigned gate is ${flight.gate}, located in ${flight.terminal}.`,
        action: {
          label: `🗺️ Navigate to Gate ${flight.gate}`,
          path: "/navigation",
        },
      };
    }

    // Terminal
    if (
      lowerText.includes("terminal") ||
      lowerText.includes("which terminal")
    ) {
      return {
        text: `Your flight ${flight.id} departs from Terminal ${flight.terminal}. Your assigned gate is ${flight.gate}.`,
      };
    }

    // Destination
    if (
      lowerText.includes("destination") ||
      lowerText.includes("where am i flying") ||
      lowerText.includes("where am i going")
    ) {
      return {
        text: `You are flying from ${flight.from} (${flight.fromCode}) to ${flight.to} (${flight.toCode}) on flight ${flight.id}.`,
      };
    }

    // Boarding
    if (
      lowerText.includes("board") ||
      lowerText.includes("boarding")
    ) {
      return {
        text: "To board your flight, first check your flight status and gate. Then proceed through security if required and follow the signs to your gate. Make sure you reach the gate before boarding closes.",
      };
    }

    // Restroom
    if (
      lowerText.includes("restroom") ||
      lowerText.includes("washroom") ||
      lowerText.includes("toilet")
    ) {
      return {
        text: "You can find restrooms throughout the terminal. Open Airport Services → Facilities to find available restroom facilities.",
        action: {
          label: "🚻 Open Facilities",
          path: "/services?category=Facilities",
        },
      };
    }

    // Food
    if (
      lowerText.includes("food") ||
      lowerText.includes("restaurant") ||
      lowerText.includes("cafe") ||
      lowerText.includes("café") ||
      lowerText.includes("eat")
    ) {
      return {
        text: "You can explore restaurants, cafés and food options available inside the airport.",
        action: {
          label: "🍴 Open Food & Dining",
          path: "/services?category=Food",
        },
      };
    }

    // Medical
    if (
      lowerText.includes("medical") ||
      lowerText.includes("doctor") ||
      lowerText.includes("hospital")
    ) {
      return {
        text: "Medical assistance is available through the airport medical center. For urgent situations, use Emergency & Assistance.",
        action: {
          label: "🏥 Open Medical Services",
          path: "/services?category=Medical",
        },
      };
    }

    // Shopping
    if (
      lowerText.includes("shopping") ||
      lowerText.includes("shop") ||
      lowerText.includes("store")
    ) {
      return {
        text: "You can explore airport shops, travel essentials, cosmetics and other stores.",
        action: {
          label: "🛍️ Open Shopping",
          path: "/services?category=Shopping",
        },
      };
    }

    // Lounge
    if (
      lowerText.includes("lounge") ||
      lowerText.includes("lounges")
    ) {
      return {
        text: "You can find comfortable airport lounges where you can relax, work and refresh before your flight.",
        action: {
          label: "💺 Open Lounges",
          path: "/services?category=Lounge",
        },
      };
    }

    // Currency
    if (
      lowerText.includes("currency") ||
      lowerText.includes("exchange") ||
      lowerText.includes("money")
    ) {
      return {
        text: "You can find currency exchange counters inside the terminal.",
        action: {
          label: "💱 Open Currency Exchange",
          path: "/services?category=Currency",
        },
      };
    }

    // Baggage
    if (
      lowerText.includes("baggage") ||
      lowerText.includes("luggage") ||
      lowerText.includes("lost bag") ||
      lowerText.includes("lost baggage")
    ) {
      return {
        text: "AeroGuide can help you locate baggage assistance and lost-item support.",
        action: {
          label: "🧳 Open Baggage Assistance",
          path: "/services?category=Baggage",
        },
      };
    }

    // Translator
    if (
      lowerText.includes("translate") ||
      lowerText.includes("translator") ||
      lowerText.includes("language")
    ) {
      return {
        text: "AeroGuide Translator provides useful airport phrases in Hindi, Telugu, Tamil, Kannada and Malayalam.",
        action: {
          label: "🌐 Open Translator",
          path: "/translator",
        },
      };
    }

    // Emergency
    if (
      lowerText.includes("emergency") ||
      lowerText.includes("security") ||
      lowerText.includes("urgent") ||
      lowerText.includes("help me")
    ) {
      return {
        text: "If you need urgent assistance, use the Emergency & Assistance section.",
        action: {
          label: "🚨 Open Emergency Assistance",
          path: "/emergency",
        },
      };
    }

    // Navigation
    if (
      lowerText.includes("direction") ||
      lowerText.includes("navigate") ||
      lowerText.includes("where is my gate")
    ) {
      return {
        text: `Your assigned gate is ${flight.gate}. AeroGuide Navigation can help you find your way there.`,
        action: {
          label: "🗺️ Open Navigation",
          path: "/navigation",
        },
      };
    }

    // Default response
    return {
      text: "I can help you with flight details, boarding, airport navigation, food, facilities, medical assistance, shopping, baggage, lounges, currency exchange, translation and emergencies.",
    };
  };

  // ==============================
  // SEND MESSAGE
  // ==============================

  const sendMessage = (text = message) => {
    if (!text.trim()) return;

    const userMessage = {
      sender: "user",
      text: text,
    };

    const response = getAIResponse(text);

    const aiMessage = {
      sender: "ai",
      text: response.text,
      action: response.action,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      aiMessage,
    ]);

    setMessage("");
  };

  // ==============================
  // UI
  // ==============================

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">

        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">

          <button
            onClick={() => (window.location.href = "/passenger")}
            className="p-2 rounded-xl hover:bg-white/10 transition"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center">
            <Bot
              className="text-violet-400"
              size={24}
            />
          </div>

          <div>
            <h1 className="font-bold text-lg">
              AeroGuide AI
            </h1>

            <p className="text-xs text-slate-500">
              Your airport travel assistant
            </p>
          </div>

        </div>

      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-6 py-8">

        {/* Intro */}
        <div className="text-center mb-8">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 text-violet-400 text-sm mb-4">

            <Sparkles size={16} />

            AI Powered Assistance

          </div>

          <h2 className="text-3xl md:text-4xl font-bold">
            How can I help you?
          </h2>

          <p className="text-slate-400 mt-2">
            Ask me anything about your airport journey.
          </p>

        </div>

        {/* Chat */}
        <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">

          {/* Messages */}
          <div className="p-5 md:p-6 space-y-5 min-h-[420px] max-h-[520px] overflow-y-auto">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.sender === "user"
                      ? "bg-cyan-500 text-slate-950"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >

                  {msg.sender === "ai" && (
                    <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold mb-2">
                      <Bot size={14} />
                      AEROGUIDE AI
                    </div>
                  )}

                  <p className="text-sm leading-relaxed">
                    {msg.text}
                  </p>

                  {/* Action Button */}
                  {msg.action && (
                    <button
                      onClick={() =>
                        (window.location.href = msg.action.path)
                      }
                      className="mt-3 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-sm font-semibold hover:bg-cyan-400 transition"
                    >
                      {msg.action.label}
                    </button>
                  )}

                </div>

              </div>

            ))}

          </div>

          {/* Suggestions */}
          <div className="border-t border-white/10 p-4">

            <p className="text-xs text-slate-500 mb-3">
              Quick questions
            </p>

            <div className="grid sm:grid-cols-2 gap-2">

              {suggestions.map((suggestion) => {

                const Icon = suggestion.icon;

                return (
                  <button
                    key={suggestion.text}
                    onClick={() =>
                      sendMessage(suggestion.text)
                    }
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition text-left"
                  >

                    <Icon
                      size={17}
                      className="text-cyan-400"
                    />

                    <span className="text-sm">
                      {suggestion.text}
                    </span>

                  </button>
                );

              })}

            </div>

          </div>

          {/* Input */}
          <div className="border-t border-white/10 p-4">

            <div className="flex items-center gap-3">

              <input
                type="text"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask AeroGuide anything..."
                className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400/40"
              />

              <button
                onClick={() => sendMessage()}
                className="p-3 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition"
              >
                <Send size={19} />
              </button>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AIAssistant;