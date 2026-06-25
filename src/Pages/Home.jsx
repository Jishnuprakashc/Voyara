import { useNavigate } from "react-router-dom";
import askAI from "../assets/ask_ai.svg";
import flights from "../assets/flight.svg";
import arVR from "../assets/home_ar_vr.svg";
import visa from "../assets/home_visa.svg";
import planner from "../assets/home_planner.svg";
import translate from "../assets/home_transalate.svg";
import SOS from "../assets/home_sos.svg";
import vrTour from "../assets/home_vr_tour.svg";

const Home = () => {
  const navigate = useNavigate();

  const STATS = [
    { value: "17", label: "AI Tools" },
    { value: "$3.2K", label: "Budget" },
    { value: "4.9 ★", label: "Itinerary", gold: true },
  ];

  const QUICK_ACTIONS = [
    {
      label: "Ask AI",
      image: askAI,
      bg: "bg-violet-100",
      path: "/voyara-ai",
      state: null,
    },

    {
      label: "Flights",
      image: flights,
      bg: "bg-blue-100",
      path: "/plan",
      state: { tab: "flights" },
    },

    {
      label: "AR/VR",
      image: arVR,
      bg: "bg-green-100",
      path: "/navigate",
      state: { tab: "AR/VR" },
    },

    {
      label: "Visa",
      image: visa,
      bg: "bg-orange-100",
      path: "/safety",
      state: { tab: "visa" },
    },

    {
      label: "Planner",
      image: planner,
      bg: "bg-teal-100",
      path: "/plan",
      state: { tab: "planner" },
    },

    {
      label: "Translate",
      image: translate,
      bg: "bg-pink-100",
      path: "/voyara-ai",
      state: null,
    },

    {
      label: "VR Tour",
      image: vrTour,
      bg: "bg-yellow-100",
      path: "/navigate",
      state: { tab: "AR/VR" },
    },

    {
      label: "SOS",
      image: SOS,
      bg: "bg-red-100",
      path: "/safety",
      state: { tab: "sos" },
    },
  ];

  const EXPLORE_TOKYO = [
    {
      title: "Senso-ji Temple",
      location: "Asakusa · Free",
      rating: "4.8",
      emoji: "🏯",
      bg: "bg-green-100",
    },

    {
      title: "Shibuya Crossing",
      location: "Shibuya · Free",
      rating: "4.8",
      emoji: "🚦",
      bg: "bg-blue-100",
    },

    {
      title: "TeamLab Planets",
      location: "Toyosu · ¥3,200",
      rating: "4.9",
      emoji: "✨",
      bg: "bg-pink-100",
    },
  ];

  return (
    <div className="min-h-screen px-4 md:px-9 pt-4 pb-24 md:pb-6">
      <div className="max-w-screen-xl mx-auto flex flex-col gap-6">
        {/* HERO */}
        <div
          className="rounded-2xl p-5 md:p-9 flex flex-col md:flex-row items-center md:items-center justify-between gap-4 md:gap-6"
          style={{
            background:
              "linear-gradient(135deg, #1a3a8f 0%, #2d5be3 60%, #4a9fff 100%)",
          }}
        >
          <div className="flex flex-col gap-2 flex-1 w-full">
            <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
              Good morning, Jishnu ✨
            </h1>

            <p className="text-sm md:text-base text-white/75 leading-relaxed">
              Your Tokyo adventure is in 162 days. Itinerary locked & ready!
            </p>

            <div className="flex items-center gap-2 md:gap-3 bg-white/[0.12] border border-white/20 rounded-xl px-3 md:px-5 py-3 md:py-3.5 mt-2 w-full text-left">
              <span className="text-xl md:text-2xl text-white">🇮🇳→🇯🇵</span>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm md:text-base font-semibold text-white">
                  New Delhi → Tokyo Narita
                </span>
                <span className="text-xs md:text-sm text-white/60">
                  Aug 15 – Aug 29, 2026 · Air India AI-306
                </span>
              </div>
              <span className="ml-auto text-xs md:text-sm font-bold bg-[#4A9FFF] text-white px-2 md:px-2.5 py-1 rounded-lg">
                14d
              </span>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-center gap-1 bg-white/10 border border-white/15 rounded-2xl px-8 py-6 flex-shrink-0">
            <span className="text-6xl font-extrabold text-white leading-none">
              162
            </span>
            <span className="text-sm text-white/60 uppercase tracking-widest mt-1">
              Days to go
            </span>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {STATS.map(({ value, label, gold }) => (
            <div
              key={label}
              className="bg-white rounded-2xl px-4 md:px-7 py-4 md:py-6 flex flex-col gap-1 items-center border border-black/[0.06]"
            >
              <span
                className={`text-2xl md:text-4xl font-bold ${
                  gold ? "text-yellow-500" : "text-[#1a3a8f]"
                }`}
              >
                {value}
              </span>

              <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* QUICK ACTIONS */}
        <div className="flex flex-col gap-3 md:gap-4">
          <h2 className="text-lg md:text-xl font-bold text-gray-800">
            Quick Actions
          </h2>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
            {QUICK_ACTIONS.map(({ label, image, bg, path, state }) => (
              <button
                key={label}
                onClick={() =>
                  navigate(path, {
                    state: state || {},
                  })
                }
                className="bg-white rounded-xl py-3 md:py-4 px-1 md:px-3 flex flex-col items-center gap-2 md:gap-2.5 border border-black/[0.06] cursor-pointer hover:border-[#4A9FFF] hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(74,159,255,0.15)] transition-all duration-150"
              >
                <div
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center ${bg}`}
                >
                  <img
                    src={image}
                    alt={label}
                    className="w-6 h-6 md:w-7 md:h-7 object-contain"
                  />
                </div>

                <span className="text-xs md:text-sm font-semibold text-gray-700 text-center leading-tight">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* WEATHER */}
        <div
          className="rounded-[20px] md:rounded-[28px] p-4 md:p-6 flex items-center justify-between overflow-hidden relative"
          style={{
            background:
              "linear-gradient(135deg, #2563eb 0%, #0ea5e9 55%, #14b8a6 100%)",
          }}
        >
          <div className="absolute w-40 h-40 bg-white/10 rounded-full -top-10 -right-10" />

          <div className="flex items-center gap-3 md:gap-5 z-10">
            <div className="text-4xl md:text-6xl">🌧️</div>

            <div className="flex flex-col gap-0.5 md:gap-1">
              <span className="text-sm md:text-base text-white/80 font-medium">
                Tokyo, Japan · Aug 15
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-white leading-none">
                28°C
              </h2>

              <p className="text-sm md:text-base text-white/80">
                Partly Cloudy · Feels like 31°C
              </p>

              <div className="flex items-center gap-2 md:gap-4 mt-1 md:mt-2 text-xs md:text-sm text-white/80">
                <span>💧 78%</span>
                <span>💨 12 km/h</span>
                <span>☀️ 6:30 AM</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Explore Tokyo ── */}
        <div className="flex flex-col gap-3 md:gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-bold text-[#1f2340]">
              Explore Tokyo
            </h2>
            <button className="text-sm md:text-base font-semibold text-[#596080] flex items-center gap-1">
              See all →
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {EXPLORE_TOKYO.map(({ title, location, rating, emoji, bg }) => (
              <div
                key={title}
                className="bg-white rounded-2xl overflow-hidden border border-black/[0.05]"
              >
                <div
                  className={`h-16 md:h-24 flex items-center justify-center text-3xl md:text-5xl ${bg}`}
                >
                  {emoji}
                </div>
                <div className="p-2 md:p-3 flex flex-col gap-0.5 md:gap-1">
                  <h3 className="text-xs md:text-sm font-bold text-[#1f2340] leading-tight">
                    {title}
                  </h3>
                  <p className="text-[11px] md:text-xs text-gray-400">
                    {location}
                  </p>
                  <span className="text-[11px] md:text-xs text-yellow-500 font-semibold">
                    ⭐ {rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Voyara AI Tip ── */}
        <div className="bg-white rounded-3xl border-l-4 border-[#0ea5e9] p-4 md:p-6 flex flex-col gap-2 md:gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[#0ea5e9] text-xl md:text-2xl">✨</span>
            <h3 className="text-[#0ea5e9] font-bold text-base md:text-lg">
              VOYARA AI TIP
            </h3>
          </div>
          <p className="text-[#303552] leading-7 md:leading-8 text-sm md:text-base">
            JP In Japan, it's considered rude to eat while walking. Enjoy your
            street food standing at the stall or in a designated eating area.
            Also, carry ¥10,000 cash — many small restaurants don't accept
            cards!
          </p>
        </div>

        {/* ── Trip Readiness ── */}
        <div className="bg-white rounded-[24px] md:rounded-[30px] p-4 md:p-5 border border-black/[0.04] flex flex-col gap-4 md:gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-5 h-5 rounded-md bg-[#8BE59D] flex items-center justify-center text-white text-xs font-bold">
                ✓
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold text-[#1f2340]">
                Trip Readiness
              </h2>
            </div>
            <div className="bg-[#A7F0B4] text-[#1a8d3c] text-xs md:text-sm font-bold px-3 md:px-4 py-1 rounded-full">
              85% Ready
            </div>
          </div>

          <div className="flex flex-col gap-4 md:gap-5">
            {[
              {
                label: "Flights Booked",
                pct: "100%",
                color: "#4CD964",
                bg: "#d8f5df",
                display: "✓",
                textColor: "text-[#69d77f]",
              },
              {
                label: "Hotel Confirmed",
                pct: "100%",
                color: "#4CD964",
                bg: "#d8f5df",
                display: "✓",
                textColor: "text-[#69d77f]",
              },
              {
                label: "Visa Approved",
                pct: "100%",
                color: "#4CD964",
                bg: "#d8f5df",
                display: "✓",
                textColor: "text-[#69d77f]",
              },
              {
                label: "Packing Checklist",
                pct: "60%",
                color: "#ff7b39",
                bg: "#ffe0cc",
                display: "60%",
                textColor: "text-[#ff7b39]",
              },
            ].map(({ label, pct, color, bg, display, textColor }) => (
              <div key={label} className="flex flex-col gap-1.5 md:gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm md:text-base font-medium text-[#4a4f68]">
                    {label}
                  </span>
                  <span
                    className={`${textColor} font-bold text-sm md:text-base`}
                  >
                    {display}
                  </span>
                </div>
                <div
                  className="w-full h-2.5 md:h-3 rounded-full overflow-hidden"
                  style={{ background: bg }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: pct, background: color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
