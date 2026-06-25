import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoArrowBackSharp } from "react-icons/io5";
import { FaRegStar } from "react-icons/fa";
import police from "../assets/police.svg";
import atm from "../assets/atm.svg";
import pharmacy from "../assets/pharmacy.svg";
import hotel from "../assets/hotel.svg";
import food from "../assets/food.svg";
import hospital from "../assets/hospital.svg";
import metro from "../assets/metro.svg";
import airport from "../assets/airport.svg";
import map from "../assets/map.svg";
import ar from "../assets/ar_vr.svg";
import explore from "../assets/explore.svg";
import ar_nav from "../assets/ar nav.svg";
import scanner from "../assets/planner.svg";
import menu from "../assets/documents.svg";
import vr_tour from "../assets/vr_tour.svg";
import camera from "../assets/enable_camera.svg";
import refresh from "../assets/refresh_poi.svg";
import sensoji from "../assets/senso_ji.svg";
import flower from "../assets/flower.svg";
import star from "../assets/star.svg";
import game from "../assets/game.svg";
import signal from "../assets/signal.svg";
import bread from "../assets/bread.svg";
import tokyoBg from "../assets/image.svg";

/* ── DATA ── */

const POI_ITEMS = [
  { label: "Hotel", bg: "#EEF0FF", image: hotel },
  { label: "Hospital", bg: "#EEF0FF", image: hospital },
  { label: "Food", bg: "#EEF0FF", image: food },
  { label: "Pharmacy", bg: "#EEF0FF", image: pharmacy },
  { label: "ATM", bg: "#EEF0FF", image: atm },
  { label: "Airport", bg: "#EEF0FF", image: airport },
  { label: "Police", bg: "#EEF0FF", image: police },
  { label: "Metro", bg: "#EEF0FF", image: metro },
];

const TRANSPORT_OPTIONS = ["Walking", "Train", "Bus", "Taxi", "Cycling"];

const AR_TOOLS = [
  { label: "AR Nav", image: ar_nav },
  { label: "Scanner", image: scanner },
  { label: "Menu", image: menu },
  { label: "VR Tour", image: vr_tour },
];

const DESTINATIONS = ["Senso-ji", "Shibuya", "Akihabara", "Tsukiji"];

const ATTRACTIONS = [
  {
    id: 1,
    name: "Senso-ji",
    price: "Free",
    rating: 4.5,
    image: sensoji,
    bg: "#E8F5E9",
  },
  {
    id: 2,
    name: "Shinjuku Gyoen",
    price: "¥500",
    rating: 4.6,
    image: flower,
    bg: "#FCE4EC",
  },
  {
    id: 3,
    name: "TeamLab Planets",
    price: "¥3,200",
    rating: 4.5,
    image: star,
    bg: "#E8F5E9",
  },
  {
    id: 4,
    name: "Akihabara",
    price: "Free",
    rating: 4.5,
    image: game,
    bg: "#EEEEEE",
  },
  {
    id: 5,
    name: "Shibuya Crossing",
    price: "Free",
    rating: 4.5,
    image: signal,
    bg: "#E8F5E9",
  },
  {
    id: 6,
    name: "Tsukiji Market",
    price: "Free",
    rating: 4.5,
    image: bread,
    bg: "#FFF9C4",
  },
];

const MOCK_AR_PICKS = [
  {
    name: "Shinjuku Gyoen Garden",
    desc: "350 acres of zen gardens, minimal crowds before 9am. ¥500 entry.",
  },
  {
    name: "Yanaka Cemetery & Old Town",
    desc: "Tokyo's most charming retro neighborhood, unchanged since Meiji era. Free.",
  },
  {
    name: "Hamarikyu Gardens",
    desc: "Tidal gardens by Tokyo Bay with a teahouse. ¥300. Arrive before 8am.",
  },
];

const MOCK_EVENTS = [
  {
    name: "Sumida River Fireworks",
    date: "Aug 2, Asakusa",
    desc: "Japan's most spectacular hanabi — arrive 3h early!",
  },
  {
    name: "Awa Odori Festival",
    date: "Aug 14-15, Shimokitazawa",
    desc: "400-year-old dance festival.",
  },
  {
    name: "Obon Week",
    date: "Aug 13-16, citywide",
    desc: "Ancestral festival with lanterns and dances.",
  },
  {
    name: "Comiket Summer",
    date: "Aug 9-11, Big Sight",
    desc: "World's largest manga/anime event. 250K attendees!",
  },
];

/* ── JAPAN MAP ── */

function JapanMap() {
  return (
    <div className="w-full h-44 sm:h-52 rounded-2xl overflow-hidden relative bg-[#e8edf5]">
      <svg
        viewBox="0 0 400 220"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <rect width="400" height="220" fill="#dce8f0" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line
            key={`h${i}`}
            x1="0"
            y1={i * 28}
            x2="400"
            y2={i * 28}
            stroke="#c8d8e4"
            strokeWidth="0.5"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => (
          <line
            key={`v${i}`}
            x1={i * 30}
            y1="0"
            x2={i * 30}
            y2="220"
            stroke="#c8d8e4"
            strokeWidth="0.5"
          />
        ))}
        <path
          d="M280,20 Q310,15 330,25 Q345,35 340,55 Q325,65 305,60 Q285,55 275,40 Z"
          fill="#b8c9b8"
          stroke="#a0b5a0"
          strokeWidth="1"
        />
        <path
          d="M80,80 Q100,70 130,65 Q160,60 190,62 Q220,64 245,70 Q265,76 280,85 Q290,95 285,108 Q275,118 260,122 Q240,128 215,130 Q190,132 165,128 Q140,124 118,115 Q98,106 85,95 Z"
          fill="#b8c9b8"
          stroke="#a0b5a0"
          strokeWidth="1"
        />
        <path
          d="M100,130 Q120,125 135,132 Q145,140 140,155 Q130,165 115,163 Q100,160 95,148 Q90,138 100,130 Z"
          fill="#b8c9b8"
          stroke="#a0b5a0"
          strokeWidth="1"
        />
        <path
          d="M150,130 Q170,126 185,133 Q193,140 188,150 Q178,157 162,154 Q148,150 148,140 Z"
          fill="#b8c9b8"
          stroke="#a0b5a0"
          strokeWidth="1"
        />
        <circle cx="240" cy="98" r="8" fill="#2A4DD0" opacity="0.15" />
        <circle cx="240" cy="98" r="4" fill="#2A4DD0" opacity="0.9" />
        <circle cx="240" cy="98" r="2" fill="white" />
        <text x="246" y="101" fontSize="7" fill="#1a3a8f" fontWeight="bold">
          Tokyo
        </text>
        <circle cx="210" cy="105" r="3" fill="#2A4DD0" opacity="0.6" />
        <text x="196" y="103" fontSize="6" fill="#1a3a8f">
          Osaka
        </text>
        <circle cx="200" cy="100" r="3" fill="#2A4DD0" opacity="0.6" />
        <text x="186" y="98" fontSize="6" fill="#1a3a8f">
          Kyoto
        </text>
        <circle cx="295" cy="38" r="2.5" fill="#2A4DD0" opacity="0.5" />
        <text x="298" y="37" fontSize="6" fill="#555">
          Sapporo
        </text>
        <circle cx="118" cy="143" r="2.5" fill="#2A4DD0" opacity="0.5" />
        <text x="102" y="141" fontSize="6" fill="#555">
          Fukuoka
        </text>
      </svg>
      <div className="absolute top-3 right-3 flex flex-col gap-1.5">
        <button className="w-7 h-7 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 font-bold cursor-pointer">
          +
        </button>
        <button className="w-7 h-7 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 font-bold cursor-pointer">
          −
        </button>
      </div>
      <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/90 rounded-lg px-2.5 py-1 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-[11px] font-bold text-gray-700">LIVE</span>
      </div>
    </div>
  );
}

/* ── AI ROUTE SECTION ── */

function AIRouteSection() {
  const [destination, setDestination] = useState("Senso-ji Temple, Asakusa");
  const [transport, setTransport] = useState("Walking");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleGetRoute = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setLoading(false);
      setResult({
        mode: "Train (Fastest)",
        from: "Shibuya",
        to: "Asakusa",
        time: "35 mins",
        cost: "¥290",
        steps: 2,
        instructions: [
          "Take Hanzomon Line from Shibuya → Oshiage (28 min)",
          "Walk 8 min through Nakamise Street to temple",
        ],
        tip: "Google Pay works on Tokyo trains — just tap & go!",
      });
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 border border-gray-100 space-y-4">
        <div className="space-y-2">
          {/* increased label font size */}
          <label className="text-[12px] font-bold tracking-widest uppercase text-gray-400">
            Destination
          </label>
          {/* increased input font size */}
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[15px] outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all"
          />
        </div>
        <div className="space-y-2">
          {/* increased label font size */}
          <label className="text-[12px] font-bold tracking-widest uppercase text-gray-400">
            Transport
          </label>
          <div className="relative">
            {/* increased select font size */}
            <select
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[15px] outline-none focus:border-[#2A4DD0] appearance-none cursor-pointer"
            >
              {TRANSPORT_OPTIONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            {/* increased chevron icon size */}
            <i className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none" />
          </div>
        </div>
        {/* increased button font size */}
        <button
          onClick={handleGetRoute}
          disabled={loading}
          className="w-full py-3 rounded-2xl text-white font-semibold text-[15px] flex items-center justify-center gap-2 disabled:opacity-70 active:scale-[0.98] transition-all cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
          }}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Finding Route...
            </>
          ) : (
            "Get AI Route"
          )}
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-2xl border-l-4 border-[#2A4DD0] px-4 py-4 space-y-3">
          <div className="flex items-center gap-2">
            {/* increased AI icon container */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#EEF0FF" }}
            >
              <i className="ti ti-robot text-[16px] text-[#2A4DD0]" />
            </div>
            {/* increased label font size */}
            <span className="text-[12px] font-bold text-[#2A4DD0] tracking-widest uppercase">
              AI Recommendation
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* increased icon size */}
            <i className="ti ti-train text-[17px] text-gray-500" />
            {/* increased font size */}
            <span className="text-[14px] font-semibold text-gray-800">
              {result.mode} — {result.from} → {result.to}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {/* increased icon size */}
            <i className="ti ti-clock text-[15px] text-gray-400" />
            {/* increased font size */}
            <span className="text-[14px] text-gray-600">
              {result.time} | {result.cost} | {result.steps} steps
            </span>
          </div>
          <ul className="space-y-1.5 pl-1">
            {result.instructions.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[14px] text-gray-700"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2A4DD0] flex-shrink-0" />
                {step}
              </li>
            ))}
          </ul>
          <div className="flex items-start gap-2 pt-1 border-t border-gray-100">
            {/* increased icon size */}
            <i className="ti ti-info-circle text-[16px] text-[#4A9FFF] mt-0.5 flex-shrink-0" />
            {/* increased font size */}
            <span className="text-[13px] text-[#2A4DD0]">{result.tip}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── AR/VR TAB ── */

function ARVRTab() {
  const [activeTool, setActiveTool] = useState("AR Nav");
  const [activeDest, setActiveDest] = useState("Senso-ji");
  const [navigateTo, setNavigateTo] = useState("Senso-ji Temple");
  const [routeActive, setRouteActive] = useState(false);

  return (
    <div className="space-y-5">
      {/* increased title font size */}
      <h2 className="text-[19px] font-bold text-gray-900">
        AR / VR Experience
      </h2>

      {/* AR Tool Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {AR_TOOLS.map(({ label, image }) => (
          <button
            key={label}
            onClick={() => setActiveTool(label)}
            className={`rounded-2xl border p-3 flex flex-col items-center gap-2 transition-all cursor-pointer
              ${activeTool === label ? "bg-[#EEF0FF] border-[#2A4DD0]" : "bg-white border-gray-200 hover:bg-gray-50"}`}
          >
            {/* increased icon container size */}
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${activeTool === label ? "bg-[#2A4DD0]/10" : "bg-gray-100"}`}
            >
              {/* increased icon size */}
              <img
                src={image}
                alt={label}
                className="w-7 h-7 object-contain"
                style={{
                  filter:
                    activeTool === label
                      ? "invert(27%) sepia(95%) saturate(1500%) hue-rotate(210deg)"
                      : "none",
                }}
              />
            </div>
            {/* increased label font size */}
            <span
              className={`text-[13px] font-medium ${activeTool === label ? "text-[#2A4DD0]" : "text-gray-700"}`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* AR Camera View */}
      <div className="relative w-full h-56 sm:h-64 rounded-4xl overflow-hidden">
        <img
          src={tokyoBg}
          alt="Tokyo"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1.5">
          {/* increased icon size */}
          <i className="ti ti-map-pin text-[14px] text-white" />
          {/* increased font size */}
          <span className="text-[13px] text-white font-medium">
            Asakusa, Tokyo
          </span>
        </div>
      </div>

      {/* Enable Camera & Refresh */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button className="flex-1 min-h-[48px] rounded-xl bg-white border border-gray-200 text-[15px] font-medium flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-all">
          {/* increased icon size */}
          <img src={camera} alt="" className="w-5 h-5" />
          Enable Camera
        </button>
        <button className="flex-1 min-h-[48px] rounded-xl bg-white border border-gray-200 text-[15px] font-medium flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-all">
          {/* increased icon size */}
          <img src={refresh} alt="" className="w-5 h-5" />
          Refresh POI
        </button>
      </div>

      {/* Destination Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {DESTINATIONS.map((d) => (
          <button
            key={d}
            onClick={() => {
              setActiveDest(d);
              setNavigateTo(`${d} Temple`);
              setRouteActive(false);
            }}
            className={`px-4 py-1.5 rounded-full text-[14px] font-medium whitespace-nowrap border transition-all cursor-pointer
              ${
                activeDest === d
                  ? "bg-white border-gray-300 text-gray-800 shadow-sm"
                  : "bg-transparent border-transparent text-gray-400 hover:text-gray-600"
              }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Navigate To */}
      <div className="space-y-1.5">
        {/* increased label font size */}
        <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
          Navigate To
        </label>
        {/* increased input font size */}
        <input
          type="text"
          value={navigateTo}
          onChange={(e) => setNavigateTo(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all"
          placeholder="Search destination"
        />
      </div>

      {/* Search Button */}
      <button
        onClick={() => setRouteActive(true)}
        className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white active:scale-[0.98] transition-all cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
        }}
      >
        Search Stays
      </button>

      {/* AR Route Active Card */}
      {routeActive && (
        <div className="bg-white rounded-2xl border-l-4 border-l-[#2A4DD0] border border-gray-100 px-5 py-4 space-y-2">
          <div className="flex items-center gap-2">
            {/* increased icon size */}
            <i className="ti ti-navigation text-[16px] text-[#2A4DD0]" />
            {/* increased font size */}
            <p className="text-[13px] font-bold text-[#2A4DD0] tracking-widest uppercase">
              AR Route Active
            </p>
          </div>
          {/* increased font size */}
          <p className="text-[15px] font-semibold text-gray-900">
            Walking to {activeDest} Temple
          </p>
          {/* increased font size */}
          <p className="text-[14px] text-gray-600 leading-relaxed">
            Head <span className="font-bold text-gray-800">northeast</span> 320m
            along Nakamise-dori. Pass the orange Kaminarimon Gate on your left.
          </p>
          <div className="flex items-center gap-4 pt-1">
            <div className="flex items-center gap-1.5">
              {/* increased icon size */}
              <i className="ti ti-clock text-[15px] text-gray-400" />
              {/* increased font size */}
              <span className="text-[13px] text-gray-500">4 min walk</span>
            </div>
            <div className="flex items-center gap-1.5">
              {/* increased icon size */}
              <i className="ti ti-map-pin text-[15px] text-gray-400" />
              {/* increased font size */}
              <span className="text-[13px] text-gray-500">320m remaining</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── EXPLORE TAB ── */

function ExploreTab() {
  const [vibe, setVibe] = useState("Peaceful morning");
  const [showPicks, setShowPicks] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const [loadingPicks, setLoadingPicks] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(false);

  const handleAIPicks = () => {
    setLoadingPicks(true);
    setShowPicks(false);
    setTimeout(() => {
      setLoadingPicks(false);
      setShowPicks(true);
    }, 1400);
  };

  const handleAIEvents = () => {
    setLoadingEvents(true);
    setShowEvents(false);
    setTimeout(() => {
      setLoadingEvents(false);
      setShowEvents(true);
    }, 1400);
  };

  return (
    <div className="space-y-5">
      {/* increased title font size */}
      <h2 className="text-[19px] font-bold text-gray-900">Explore Tokyo</h2>

      {/* Vibe Input */}
      <div className="bg-white rounded-2xl border border-gray-100 px-4 py-4 space-y-3">
        {/* increased label font size */}
        <label className="text-[12px] font-bold text-gray-400 tracking-widest uppercase">
          What's your vibe right now?
        </label>
        {/* increased input font size */}
        <input
          type="text"
          value={vibe}
          onChange={(e) => setVibe(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
          placeholder="e.g. Peaceful morning, Adventurous..."
        />
        {/* increased button font size */}
        <button
          onClick={handleAIPicks}
          disabled={loadingPicks}
          className="w-full py-3 rounded-2xl text-[16px] font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-70 active:scale-[0.98] transition-all cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
          }}
        >
          {loadingPicks ? (
            <>
              <svg
                className="animate-spin w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Finding picks...
            </>
          ) : (
            "AI Picks For You"
          )}
        </button>
      </div>

      {/* AI Picks Result */}
      {showPicks && (
        <div className="bg-white rounded-2xl border-l-4 border-[#2A4DD0] border border-gray-100 px-4 py-4 space-y-3">
          <div className="flex items-center gap-2">
            {/* increased AI icon container */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#EEF0FF" }}
            >
              <i className="ti ti-robot text-[16px] text-[#2A4DD0]" />
            </div>
            {/* increased label font size */}
            <p className="text-[12px] font-bold text-[#2A4DD0] tracking-widest uppercase">
              AI Route Active
            </p>
          </div>
          <ul className="space-y-2.5">
            {MOCK_AR_PICKS.map((pick, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[14px] text-gray-700"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2A4DD0] flex-shrink-0" />
                <span>
                  <span className="font-semibold text-gray-900">
                    {pick.name}
                  </span>{" "}
                  — {pick.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Top Attractions */}
      <div className="space-y-3">
        {/* increased section heading font size */}
        <h3 className="text-[15px] font-bold text-gray-800 tracking-widest uppercase">
          Top Attractions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ATTRACTIONS.map((a) => (
            <div
              key={a.id}
              className="bg-white rounded-2xl border border-gray-100 p-3 hover:border-[#2A4DD0]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 sm:block">
                <div
                  className="w-20 h-20 sm:w-full sm:h-28 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: a.bg }}
                >
                  {/* increased attraction icon size */}
                  <img
                    src={a.image}
                    alt={a.name}
                    className="w-13 h-13 sm:w-18 sm:h-18 object-contain"
                  />
                </div>
                <div className="flex-1 sm:mt-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {/* increased attraction name font size */}
                      <p className="text-[15px] font-semibold text-gray-900 leading-tight">
                        {a.name}
                      </p>
                      {/* increased price font size */}
                      <span className="text-[13px] text-gray-500 mt-1 block">
                        {a.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full flex-shrink-0">
                      {/* increased star icon size */}
                      <FaRegStar className="text-[12px] text-yellow-500" />
                      {/* increased rating font size */}
                      <span className="text-[12px] font-semibold text-gray-700">
                        {a.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Event Recommendation */}
      <button
        onClick={handleAIEvents}
        disabled={loadingEvents}
        className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-70 active:scale-[0.98] transition-all cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
        }}
      >
        {loadingEvents ? (
          <>
            <svg
              className="animate-spin w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
            Loading events...
          </>
        ) : (
          "AI Event Recommendation"
        )}
      </button>

      {/* Events Result */}
      {showEvents && (
        <div className="bg-white rounded-2xl border-l-4 border-[#2A4DD0] border border-gray-100 px-4 py-4 space-y-3">
          {/* increased font size */}
          <p className="text-[14px] font-bold text-gray-800">August Events</p>
          <ul className="space-y-2.5">
            {MOCK_EVENTS.map((ev, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[14px] text-gray-700"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2A4DD0] flex-shrink-0" />
                <span>
                  <span className="font-semibold text-gray-900">{ev.name}</span>
                  {" — "}
                  {ev.date}. {ev.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ── MAIN ── */

export default function Navigate() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.tab || "Map");
  const [activePOI, setActivePOI] = useState(null);

  const TABS = [
    { label: "Map", image: map },
    { label: "AR/VR", image: ar },
    { label: "Explore", image: explore },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FB] overflow-x-hidden pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/")}
          className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-50 transition-colors cursor-pointer"
        >
          {/* increased back arrow size */}
          <IoArrowBackSharp className="text-gray-600" size={20} />
        </button>
        {/* increased header title font size */}
        <h1 className="flex-1 text-center text-[17px] sm:text-[19px] font-semibold text-gray-900 pr-9">
          Navigate
        </h1>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 px-2 sm:px-6">
        <div className="flex justify-center gap-1.5 py-2 overflow-x-auto no-scrollbar">
          {TABS.map(({ label, image }) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer
          ${
            activeTab === label
              ? "bg-[#2A4DD0] text-white shadow-sm"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
            >
              <img
                src={image}
                alt={label}
                className="w-4 h-4"
                style={{
                  filter:
                    activeTab === label ? "brightness(0) invert(1)" : "none",
                }}
              />
              {label}
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="px-4 sm:px-5 py-5 max-w-2xl mx-auto space-y-5">
        {/* Map Tab */}
        {activeTab === "Map" && (
          <>
            <div>
              {/* increased section title font size */}
              <h2 className="text-[19px] font-bold text-gray-900 mb-3">
                Live Navigation
              </h2>
              <JapanMap />
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {POI_ITEMS.map(({ label, bg, image }) => (
                <button
                  key={label}
                  onClick={() =>
                    setActivePOI(activePOI === label ? null : label)
                  }
                  className={`rounded-xl border p-2 sm:p-3 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer
                    ${activePOI === label ? "border-[#2A4DD0] bg-[#EEF0FF]" : "border-gray-100 bg-white hover:border-[#2A4DD0]/30"}`}
                >
                  {/* increased POI icon container size */}
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center"
                    style={{ background: bg }}
                  >
                    {/* increased POI icon size */}
                    <img
                      src={image}
                      alt={label}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    />
                  </div>
                  {/* increased POI label font size */}
                  <span className="text-[11px] sm:text-[13px] font-medium text-gray-700 text-center leading-tight">
                    {label}
                  </span>
                </button>
              ))}
            </div>

            <AIRouteSection />
          </>
        )}

        {activeTab === "AR/VR" && <ARVRTab />}
        {activeTab === "Explore" && <ExploreTab />}
      </div>
    </div>
  );
}
