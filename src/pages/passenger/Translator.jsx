import { useState } from "react";
import {
  Languages,
  ArrowLeft,
  Volume2,
  Plane,
  MapPin,
  HeartPulse,
  Utensils,
  Luggage,
} from "lucide-react";

function Translator() {
  const [language, setLanguage] = useState("Hindi");

  const phrases = [
    {
      english: "Where is my boarding gate?",
      translations: {
        Hindi: "मेरा बोर्डिंग गेट कहाँ है?",
        Telugu: "నా బోర్డింగ్ గేట్ ఎక్కడ ఉంది?",
        Tamil: "எனது போர்டிங் கேட் எங்கே உள்ளது?",
        Kannada: "ನನ್ನ ಬೋರ್ಡಿಂಗ್ ಗೇಟ್ ಎಲ್ಲಿದೆ?",
        Malayalam: "എന്റെ ബോർഡിംഗ് ഗേറ്റ് എവിടെയാണ്?",
      },
      icon: Plane,
    },

    {
      english: "Where is the restroom?",
      translations: {
        Hindi: "शौचालय कहाँ है?",
        Telugu: "రెస్ట్‌రూమ్ ఎక్కడ ఉంది?",
        Tamil: "கழிப்பறை எங்கே உள்ளது?",
        Kannada: "ಶೌಚಾಲಯ ಎಲ್ಲಿದೆ?",
        Malayalam: "വിശ്രമമുറി എവിടെയാണ്?",
      },
      icon: MapPin,
    },

    {
      english: "I need medical assistance.",
      translations: {
        Hindi: "मुझे चिकित्सा सहायता चाहिए।",
        Telugu: "నాకు వైద్య సహాయం కావాలి.",
        Tamil: "எனக்கு மருத்துவ உதவி தேவை.",
        Kannada: "ನನಗೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಬೇಕು.",
        Malayalam: "എനിക്ക് വൈദ്യസഹായം വേണം.",
      },
      icon: HeartPulse,
    },

    {
      english: "Where can I find food?",
      translations: {
        Hindi: "मुझे खाना कहाँ मिलेगा?",
        Telugu: "నాకు ఆహారం ఎక్కడ దొరుకుతుంది?",
        Tamil: "உணவு எங்கே கிடைக்கும்?",
        Kannada: "ಆಹಾರ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?",
        Malayalam: "ഭക്ഷണം എവിടെ ലഭിക്കും?",
      },
      icon: Utensils,
    },

    {
      english: "Where is the baggage claim?",
      translations: {
        Hindi: "बैगेज क्लेम कहाँ है?",
        Telugu: "బ్యాగేజ్ క్లెయిమ్ ఎక్కడ ఉంది?",
        Tamil: "பேக்கேஜ் கிளைம் எங்கே உள்ளது?",
        Kannada: "ಬ್ಯಾಗೇಜ್ ಕ್ಲೇಮ್ ಎಲ್ಲಿದೆ?",
        Malayalam: "ബാഗേജ് ക്ലെയിം എവിടെയാണ്?",
      },
      icon: Luggage,
    },
  ];

  const speakPhrase = (text) => {
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(speech);
    }
  };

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

          <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center">

            <Languages
              className="text-cyan-400"
              size={24}
            />

          </div>

          <div>

            <h1 className="font-bold text-lg">
              AeroGuide Translator
            </h1>

            <p className="text-xs text-slate-500">
              Helpful phrases for your airport journey
            </p>

          </div>

        </div>

      </header>


      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* Introduction */}
        <div className="mb-8">

          <p className="text-cyan-400 text-sm font-medium mb-2">
            TRAVEL WITH CONFIDENCE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Airport Phrase Translator
          </h2>

          <p className="text-slate-400 mt-2 max-w-2xl">
            Quickly translate common airport phrases into
            languages spoken across India.
          </p>

        </div>


        {/* Language Selection */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 mb-8">

          <p className="text-sm text-slate-400 mb-3">
            Translate English phrases to
          </p>

          <div className="flex flex-wrap gap-2">

            {[
              "Hindi",
              "Telugu",
              "Tamil",
              "Kannada",
              "Malayalam",
            ].map((item) => (

              <button
                key={item}
                onClick={() => setLanguage(item)}
                className={`px-4 py-2 rounded-xl text-sm transition ${
                  language === item
                    ? "bg-cyan-500 text-slate-950 font-semibold"
                    : "bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

        </div>


        {/* Phrase Cards */}
        <section>

          <div className="flex items-center justify-between mb-5">

            <div>

              <h3 className="text-xl font-bold">
                Useful Airport Phrases
              </h3>

              <p className="text-sm text-slate-400 mt-1">
                Select a phrase and show it to airport staff.
              </p>

            </div>

            <Languages
              className="text-cyan-400 hidden sm:block"
              size={24}
            />

          </div>


          <div className="grid md:grid-cols-2 gap-4">

            {phrases.map((phrase) => {

              const Icon = phrase.icon;

              return (

                <div
                  key={phrase.english}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
                >

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-start gap-3">

                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">

                        <Icon
                          size={19}
                          className="text-cyan-400"
                        />

                      </div>

                      <div>

                        <p className="text-sm text-slate-400">
                          English
                        </p>

                        <p className="font-medium mt-1">
                          {phrase.english}
                        </p>

                      </div>

                    </div>


                    <button
                      onClick={() =>
                        speakPhrase(
                          phrase.translations[language]
                        )
                      }
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
                      title="Listen"
                    >

                      <Volume2
                        size={18}
                        className="text-cyan-400"
                      />

                    </button>

                  </div>


                  <div className="mt-5 rounded-xl bg-slate-900 p-4">

                    <p className="text-xs text-slate-500 mb-1">
                      {language}
                    </p>

                    <p className="text-lg leading-relaxed">
                      {phrase.translations[language]}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </section>


        {/* Tip */}
        <div className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-5">

          <div className="flex items-start gap-3">

            <Languages
              className="text-violet-400 mt-1"
              size={20}
            />

            <div>

              <h4 className="font-semibold">
                Travel Tip
              </h4>

              <p className="text-sm text-slate-400 mt-1">
                You can show the translated phrase directly
                to airport staff if you are unable to communicate
                verbally.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Translator;