import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBackSharp } from "react-icons/io5";
import { FaStar } from "react-icons/fa";
import hyatt from "../assets/1.svg";
import roykan from "../assets/Group 24 (1).svg";
import dormy from "../assets/Group 24.svg";
import capsule from "../assets/9h Capsule Hotel.svg";
import askAI from "../assets/ask_ai.svg";
import { useRef, useEffect } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import flights from "../assets/flight.svg";
import stays from "../assets/stays.svg";
import planner from "../assets/planner.svg";
import packing from "../assets/packing.svg";
import { useLocation } from "react-router-dom";

// ─── Constants ───────────────────────────────────────────────────────────────
const TABS = [
  { label: "Flights", icon: "ti-plane", image: flights },
  { label: "Stays", icon: "ti-building", image: stays },
  { label: "Planner", icon: "ti-layout-grid", image: planner },
  { label: "Packing", icon: "ti-briefcase", image: packing },
];

const CLASS_OPTIONS = ["Economy", "Premium Economy", "Business", "First"];
const PASSENGER_OPTIONS = ["Adult", "2 Adults", "3 Adults", "Family"];
const RESULT_FILTERS = ["Best", "Cheapest", "Fastest"];

const MOCK_FLIGHTS = [
  {
    id: 1,
    flightNo: "AI-306",
    airline: "Air India",
    aircraft: "Boeing 787",
    logo: "🔴",
    logoColor: "#E3001B",
    depTime: "22:15",
    arrTime: "09:40",
    depCode: "DEL",
    arrCode: "NRT",
    duration: "9h 25m",
    stops: "Direct",
    price: "₹52,400",
    tag: "Best Value",
    tagColor: "#E8F5E9",
    tagText: "#2E7D32",
    filter: "Best",
    highlight: true,
  },
  {
    id: 2,
    flightNo: "SQ-423",
    airline: "Singapore Airlines",
    aircraft: "",
    logo: "🟡",
    logoColor: "#F5A623",
    depTime: "14:30",
    arrTime: "08:40",
    depCode: "DEL",
    arrCode: "NRT",
    duration: "12h 10m",
    stops: "1 stop · SIN 2h 30m",
    price: "₹41,200",
    tag: "Popular",
    tagColor: "#EDE7F6",
    tagText: "#4527A0",
    filter: "Cheapest",
    highlight: false,
  },
  {
    id: 3,
    flightNo: "EK-509 · A380",
    airline: "Emirates",
    aircraft: "",
    logo: "🟦",
    logoColor: "#C8102E",
    depTime: "23:45",
    arrTime: "17:35",
    depCode: "DEL",
    arrCode: "HND",
    duration: "15h 50m",
    stops: "1 stop · DXB 3h 10m",
    price: "₹41,200",
    tag: "Cheapest",
    tagColor: "#FFF8E1",
    tagText: "#E65100",
    filter: "Fastest",
    highlight: false,
  },
];

const AIRLINE_LOGOS = {
  "Air India": (
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[12px] font-bold flex-shrink-0"
      style={{ background: "#E3001B" }}
    >
      AI
    </div>
  ),
  "Singapore Airlines": (
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[12px] font-bold flex-shrink-0"
      style={{ background: "#F5A623" }}
    >
      SQ
    </div>
  ),
  Emirates: (
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[12px] font-bold flex-shrink-0"
      style={{ background: "#C8102E" }}
    >
      EK
    </div>
  ),
};

// ─── Planner Constants ────────────────────────────────────────────────────────
const TRAVELLER_OPTIONS = ["Solo", "Couple", "Family", "Group"];
const STYLE_OPTIONS = [
  "Culture",
  "Adventure",
  "Food",
  "Relaxation",
  "Shopping",
  "Nature",
];
const BUDGET_OPTIONS = [
  "Budget ($50/)",
  "Mid-range ($150/)",
  "Luxury ($300/)",
  "Ultra ($500+/)",
];

const SAMPLE_ITINERARY = {
  destination: "Tokyo, Japan",
  duration: "7 Days",
  travellers: "Solo",
  style: "Culture",
  days: [
    {
      day: 1,
      title: "Arrival & Shinjuku Night",
      stops: 4,
      activities: [
        {
          time: "2:00 PM",
          icon: "ti-plane-arrival",
          title: "Land At Narita Airport",
          desc: "Take Narita Express (N'EX) To Shinjuku — ¥3,070. 90 Mins",
          color: "#EEF0FF",
          iconColor: "#2A4DD0",
        },
        {
          time: "4:00 PM",
          icon: "ti-bed",
          title: "Check In: Dormy Inn Shibuya",
          desc: "Drop Luggage, Freshen Up In Onsen Bath. Book Airport Transfer Via Suica Card — Much Cheaper",
          color: "#E8F5E9",
          iconColor: "#2E7D32",
        },
        {
          time: "7:00 PM",
          icon: "ti-tools-kitchen-2",
          title: "Dinner: Ichiran Ramen",
          desc: "Famous Solo Ramen Booths In Shinjuku — ¥980 Per Tonkotsu Bowl",
          color: "#FFF8E1",
          iconColor: "#E65100",
        },
        {
          time: "8:00 PM",
          icon: "ti-glass",
          title: "Shinjuku Golden Gai",
          desc: "Explore Tokyo's Famous Tiny Bar Alleys — Try A Local Craft Beer. Bars Are Tiny (4 Seats!) — Just Walk In, Very Welcoming!",
          color: "#FCE4EC",
          iconColor: "#AD1457",
        },
      ],
    },
    {
      day: 2,
      title: "Asakusa & Ueno Culture",
      stops: 5,
      activities: [
        {
          time: "9:00 AM",
          icon: "ti-building-castle",
          title: "Senso-ji Temple",
          desc: "Tokyo's oldest temple. Arrive early to beat the crowds — free entry",
          color: "#E8F5E9",
          iconColor: "#2E7D32",
        },
        {
          time: "11:00 AM",
          icon: "ti-shopping-bag",
          title: "Nakamise Shopping Street",
          desc: "Pick up traditional souvenirs, matcha snacks, and crafts",
          color: "#FFF8E1",
          iconColor: "#E65100",
        },
        {
          time: "1:00 PM",
          icon: "ti-tools-kitchen-2",
          title: "Lunch: Asakusa Imahan",
          desc: "Classic sukiyaki beef lunch set — ¥1,800. Reserve ahead",
          color: "#FCE4EC",
          iconColor: "#AD1457",
        },
        {
          time: "3:00 PM",
          icon: "ti-palette",
          title: "Tokyo National Museum",
          desc: "World's largest collection of Japanese art — ¥1,000 entry",
          color: "#EEF0FF",
          iconColor: "#2A4DD0",
        },
        {
          time: "6:00 PM",
          icon: "ti-eye",
          title: "Ueno Park Sunset Stroll",
          desc: "Beautiful lake views, perfect for golden hour photography",
          color: "#E8F5E9",
          iconColor: "#2E7D32",
        },
      ],
    },
    {
      day: 3,
      title: "Shibuya & Harajuku",
      stops: 5,
      activities: [],
    },
    {
      day: 4,
      title: "Akihabara & Anime Culture",
      stops: 4,
      activities: [],
    },
    {
      day: 5,
      title: "Day Trip: Mt. Fuji",
      stops: 3,
      activities: [],
    },
    {
      day: 6,
      title: "Ginza & Odaiba",
      stops: 4,
      activities: [],
    },
    {
      day: 7,
      title: "Departure Day",
      stops: 2,
      activities: [],
    },
  ],
};

// ─── Booking Details Page ─────────────────────────────────────────────────────
function BookingPage({ flight, onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passport, setPassport] = useState("");
  const [booked, setBooked] = useState(false);
  const [errors, setErrors] = useState({});

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleConfirm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Full name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(email))
      newErrors.email = "Enter a valid email address";
    if (!passport.trim()) newErrors.passport = "Passport number is required";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-[#F4F6FB] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
          <i
            className="ti ti-check text-5xl text-green-600"
            aria-hidden="true"
          />
        </div>
        <h2 className="text-[22px] font-bold text-gray-900 mb-2">
          Booking Confirmed!
        </h2>
        <p className="text-gray-500 text-[15px] mb-1">
          {flight.airline} · {flight.flightNo}
        </p>
        <p className="text-gray-500 text-[15px] mb-6">
          {flight.depCode} → {flight.arrCode} · {flight.depTime} –{" "}
          {flight.arrTime}
        </p>
        <div className="bg-white rounded-2xl border border-gray-100 px-6 py-4 w-full max-w-sm mb-6 text-left space-y-3">
          <div className="flex justify-between text-[14px]">
            <span className="text-gray-400">Passenger</span>
            <span className="text-gray-800 font-medium">{name}</span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="text-gray-400">Flight</span>
            <span className="text-gray-800 font-medium">{flight.flightNo}</span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="text-gray-400">Duration</span>
            <span className="text-gray-800 font-medium">{flight.duration}</span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="text-gray-400">Total Paid</span>
            <span className="text-[#2A4DD0] font-bold">{flight.price}</span>
          </div>
        </div>
        <button
          onClick={onBack}
          className="w-full max-w-sm py-3.5 rounded-2xl text-[16px] font-semibold text-white cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
          }}
        >
          Back to Flights
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer flex-shrink-0"
        >
          <IoArrowBackSharp size={20} className="text-gray-600" />
        </button>
        <h1 className="text-[19px] font-semibold text-gray-900 tracking-tight flex-1 text-center pr-9">
          Booking Details
        </h1>
      </div>

      <div className="px-4 sm:px-6 py-6 pb-28 max-w-2xl mx-auto space-y-4">
        {/* Flight Summary Card */}
        <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4">
          <div className="flex items-center justify-between mb-3 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {AIRLINE_LOGOS[flight.airline]}
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-gray-800 truncate">
                  {flight.airline}
                </p>
                <p className="text-[12px] text-gray-400">{flight.flightNo}</p>
              </div>
            </div>
            <span
              className="text-[12px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
              style={{ background: flight.tagColor, color: flight.tagText }}
            >
              {flight.tag}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[22px] sm:text-[24px] font-bold text-gray-900">
                {flight.depTime}
              </p>
              <p className="text-[13px] text-gray-400">{flight.depCode}</p>
            </div>
            <div className="flex flex-col items-center flex-1 px-3 sm:px-4">
              <p className="text-[12px] text-gray-400 mb-1">
                {flight.duration}
              </p>
              <div className="flex items-center w-full gap-1">
                <div className="flex-1 h-px bg-gray-200" />
                <i
                  className="ti ti-plane text-[16px] text-gray-400"
                  aria-hidden="true"
                />
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              <p className="text-[12px] text-gray-400 mt-1 text-center">
                {flight.stops}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[22px] sm:text-[24px] font-bold text-gray-900">
                {flight.arrTime}
              </p>
              <p className="text-[13px] text-gray-400">{flight.arrCode}</p>
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 space-y-3">
          <p className="text-[14px] font-semibold text-gray-700">
            Price Breakdown
          </p>
          <div className="flex justify-between text-[14px]">
            <span className="text-gray-400">Base Fare</span>
            <span className="text-gray-800">₹44,000</span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="text-gray-400">Taxes & Fees</span>
            <span className="text-gray-800">₹8,400</span>
          </div>
          <div className="border-t border-gray-100 pt-3 flex justify-between text-[15px]">
            <span className="font-semibold text-gray-800">Total</span>
            <span className="font-bold text-[#2A4DD0]">{flight.price}</span>
          </div>
        </div>

        {/* Passenger Details */}
        <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 space-y-4">
          <p className="text-[14px] font-semibold text-gray-700">
            Passenger Details
          </p>

          {[
            {
              label: "Full Name",
              key: "name",
              value: name,
              setter: setName,
              type: "text",
              placeholder: "As on passport",
            },
            {
              label: "Email",
              key: "email",
              value: email,
              setter: setEmail,
              type: "email",
              placeholder: "you@email.com",
            },
            {
              label: "Passport Number",
              key: "passport",
              value: passport,
              setter: setPassport,
              type: "text",
              placeholder: "e.g. A1234567",
            },
          ].map(({ label, key, value, setter, type, placeholder }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                {label} <span className="text-red-400">*</span>
              </label>
              <input
                type={type}
                value={value}
                onChange={(e) => {
                  setter(e.target.value);
                  setErrors((p) => ({ ...p, [key]: "" }));
                }}
                placeholder={placeholder}
                className={`w-full bg-gray-50 border rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:ring-2 transition-all placeholder:text-gray-400
                  ${errors[key] ? "border-red-400 focus:border-red-400 focus:ring-red-100" : "border-gray-200 focus:border-[#2A4DD0] focus:ring-[#2A4DD0]/10"}`}
              />
              {errors[key] && (
                <div className="flex items-center gap-1.5 mt-1">
                  <i
                    className="ti ti-alert-circle text-[14px] text-red-500"
                    aria-hidden="true"
                  />
                  <p className="text-[13px] text-red-500">{errors[key]}</p>
                </div>
              )}
            </div>
          ))}

          <p className="text-[12px] text-gray-400">
            <span className="text-red-400">*</span> All fields are mandatory
          </p>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white transition-all duration-150 active:scale-[0.98] cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
          }}
        >
          Confirm Booking · {flight.price}
        </button>
      </div>
    </div>
  );
}

// ─── Stays Tab ────────────────────────────────────────────────────────────────
const STAY_TYPES = ["All", "Hotel", "Ryokan", "Capsule", "Hostel"];

const MOCK_STAYS = [
  {
    id: 1,
    name: "Park Hyatt Tokyo",
    location: "Shinjuku",
    type: "Hotel",
    description: "5-star Luxury · City views",
    price: "$485",
    rating: 5.0,
    bg: "#FFE4E4",
    image: hyatt,
  },
  {
    id: 2,
    name: "Ryokan Asakusa Shigetsu",
    location: "Asakusa",
    type: "Ryokan",
    description: "Traditional Ryokan · Temple views",
    price: "$165",
    rating: 5.0,
    bg: "#E4F0FF",
    image: roykan,
  },
  {
    id: 3,
    name: "Dormy Inn Shibuya",
    location: "Shibuya",
    type: "Hotel",
    description: "Business Hotel · Hot spring bath",
    price: "$98",
    rating: 4.0,
    bg: "#E8F5E9",
    image: dormy,
  },
  {
    id: 4,
    name: "9h Capsule Hotel",
    location: "Narita Airport",
    type: "Capsule",
    description: "Capsule · Transit stay",
    price: "$48",
    rating: 5.0,
    bg: "#F3E8FF",
    image: capsule,
  },
];

function StaysTab() {
  const [stayType, setStayType] = useState("All");
  const [checkIn, setCheckIn] = useState("2025-12-08");
  const [checkOut, setCheckOut] = useState("2025-12-21");
  const [showResults, setShowResults] = useState(false);

  const filtered =
    stayType === "All"
      ? MOCK_STAYS
      : MOCK_STAYS.filter((s) => s.type === stayType);

  if (showResults) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-gray-900">
            {filtered.length} Stays Found
          </h2>
          <button
            onClick={() => setShowResults(false)}
            className="text-[14px] text-[#2A4DD0] font-medium cursor-pointer"
          >
            Modify
          </button>
        </div>

        {/* Responsive grid: 1 col on mobile, 2 col on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((stay) => (
            <div
              key={stay.id}
              className="bg-white rounded-2xl border border-gray-100 px-4 py-4 flex gap-3 items-start"
            >
              <img
                src={stay.image}
                alt={stay.name}
                className="w-16 h-16 rounded-2xl flex-shrink-0 object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-semibold text-gray-900 leading-tight">
                    {stay.name}
                  </p>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <FaStar size={14} className="text-yellow-400" />
                    <span className="text-[13px] font-semibold text-gray-700">
                      {stay.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <i
                    className="ti ti-map-pin text-[13px] text-gray-400"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-gray-400">
                    {stay.location}
                  </span>
                </div>
                <p className="text-[13px] text-gray-400 mt-0.5">
                  {stay.description}
                </p>
                <p className="text-[15px] font-bold text-[#2A4DD0] mt-1">
                  {stay.price}{" "}
                  <span className="text-[13px] font-normal text-gray-400">
                    / night
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#E8EAF6] px-5 py-4">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#EEF0FF" }}
            >
              <img src={askAI} alt="" />
            </div>
            <p className="text-[12px] font-bold text-[#2A4DD0] tracking-widest uppercase">
              AI Recommendation
            </p>
          </div>
          <p className="text-[14px] text-gray-700 leading-relaxed">
            For a first-time visitor,{" "}
            <span className="font-bold text-gray-900">
              Dormy Inn Shibuya at $98/night
            </span>{" "}
            is the sweet spot — superb location, onsen bath after long days, and
            near metro. Save Park Hyatt for a special anniversary stay. Total
            accommodation budget:{" "}
            <span className="font-bold text-gray-900">
              $1,372 for 14 nights.
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-[18px] font-semibold text-gray-900">Stays</h2>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {STAY_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setStayType(type)}
            className={`px-4 py-1.5 rounded-full text-[14px] font-medium whitespace-nowrap transition-all duration-150 cursor-pointer border
              ${
                stayType === type
                  ? "bg-[#2A4DD0] text-white border-[#2A4DD0]"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700"
              }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
            Check - In
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-[14px] sm:text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
            />
            <i
              className="ti ti-calendar absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
            Check - Out
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-[14px] sm:text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
            />
            <i
              className="ti ti-calendar absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowResults(true)}
        className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white transition-all duration-150 active:scale-[0.98] cursor-pointer mt-2"
        style={{
          background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
        }}
      >
        Search Stays
      </button>
    </div>
  );
}

// ─── Flight Results Page ──────────────────────────────────────────────────────
function FlightResults({ from, to, onBack, onBook }) {
  const [activeFilter, setActiveFilter] = useState("Best");

  const filtered = MOCK_FLIGHTS.filter((f) =>
    activeFilter === "Best" ? true : f.filter === activeFilter,
  );

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer flex-shrink-0"
        >
          <IoArrowBackSharp size={20} className="text-gray-600" />
        </button>
        <div className="flex-1 text-center pr-9 min-w-0">
          <h1 className="text-[16px] sm:text-[17px] font-semibold text-gray-900 truncate">
            {from.split("(")[0].trim()} → {to.split("(")[0].trim()}
          </h1>
          <p className="text-[13px] text-gray-400">3 Flights Found</p>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-5 pb-28 max-w-2xl mx-auto space-y-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-1.5 flex gap-1">
          {RESULT_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-1 py-2 rounded-xl text-[14px] font-medium transition-all duration-150 cursor-pointer
                ${activeFilter === f ? "bg-[#2A4DD0] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.map((flight) => (
          <div
            key={flight.id}
            className="bg-white rounded-2xl border border-gray-100 px-4 sm:px-5 py-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-gray-400 truncate">
                {flight.flightNo.split("·")[0].trim()}
              </span>
              <span
                className="text-[12px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
                style={{ background: flight.tagColor, color: flight.tagText }}
              >
                {flight.tag}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-shrink-0">
                <p className="text-[22px] sm:text-[24px] font-bold text-gray-900">
                  {flight.depTime}
                </p>
                <p className="text-[13px] text-gray-400">{flight.depCode}</p>
              </div>
              <div className="flex flex-col items-center flex-1 px-3 sm:px-4 min-w-0">
                <p className="text-[12px] text-gray-400 mb-1">
                  {flight.duration}
                </p>
                <div className="flex items-center w-full gap-1">
                  <div className="flex-1 h-px bg-gray-200" />
                  <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0">
                    <i
                      className="ti ti-plus text-[11px] text-gray-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>
                <p className="text-[12px] text-gray-400 mt-1 text-center leading-tight">
                  {flight.stops}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[22px] sm:text-[24px] font-bold text-gray-900">
                  {flight.arrTime}
                </p>
                <p className="text-[13px] text-gray-400">{flight.arrCode}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-gray-50 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {AIRLINE_LOGOS[flight.airline]}
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-gray-800">
                    {flight.price}
                  </p>
                  <p className="text-[12px] text-gray-400 truncate">
                    {flight.airline} · {flight.flightNo}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onBook(flight)}
                className="px-4 sm:px-5 py-2.5 rounded-xl text-[14px] font-bold text-white cursor-pointer active:scale-95 transition-all flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
                }}
              >
                BOOK
              </button>
            </div>
          </div>
        ))}

        <div className="bg-white rounded-2xl border border-[#E8EAF6] px-4 sm:px-5 py-4 flex gap-3">
          <div
            className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center"
            style={{ background: "#EEF0FF" }}
          >
            <img src={askAI} alt="" />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-[#2A4DD0] mb-1">AI PICK</p>
            <p className="text-[14px] text-gray-700 leading-relaxed">
              <span className="font-semibold text-gray-900">
                Air India AI-306 is your best bet.
              </span>{" "}
              It's the only direct flight, saving you 3+ hours of layover
              stress. Book 60+ days ahead for this price. Seat 22A has extra
              legroom 😉
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Planner Tab ──────────────────────────────────────────────────────────────
function ItineraryResult({ data, onBack }) {
  const [expandedDay, setExpandedDay] = useState(1);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div
        className="rounded-2xl p-5 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1a3a8f 0%, #2d5be3 60%, #4a9fff 100%)",
        }}
      >
        <div className="absolute w-32 h-32 bg-white/10 rounded-full -top-10 -right-10" />
        <div className="absolute w-20 h-20 bg-white/5 rounded-full bottom-0 left-20" />
        <div className="relative z-10">
          <span className="text-[12px] font-bold text-white/60 uppercase tracking-widest">
            AI Sample Itinerary
          </span>
          <h2 className="text-[24px] sm:text-[28px] font-extrabold text-white leading-tight mt-0.5">
            {data.destination}
          </h2>
          <p className="text-[14px] text-white/70 mt-0.5">
            {data.duration} · {data.travellers} · {data.style}
          </p>
        </div>
      </div>

      {/* AI Notice */}
      <div className="bg-white rounded-2xl border border-[#E8EAF6] px-4 py-3 flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center"
          style={{ background: "#EEF0FF" }}
        >
          <img src={askAI} alt="" className="w-5 h-5" />
        </div>
        <p className="text-[13px] text-gray-600 leading-relaxed">
          Voyara AI built this itinerary based on your preferences. Tap any day
          to expand details.
        </p>
      </div>

      {/* Days Accordion — 2-col grid on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {data.days.map((dayData) => {
          const isOpen = expandedDay === dayData.day;
          const hasActivities =
            dayData.activities && dayData.activities.length > 0;

          return (
            <div
              key={dayData.day}
              className={`bg-white rounded-2xl border border-gray-100 overflow-hidden ${isOpen ? "md:col-span-2" : ""}`}
            >
              <button
                onClick={() => setExpandedDay(isOpen ? null : dayData.day)}
                className="w-full flex items-center justify-between px-4 sm:px-5 py-4 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="text-[12px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg flex-shrink-0"
                    style={{ background: "#EEF0FF", color: "#2A4DD0" }}
                  >
                    DAY {dayData.day}
                  </span>
                  <span className="text-[15px] font-semibold text-gray-900 truncate">
                    {dayData.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[12px] text-gray-400 font-medium hidden sm:block">
                    {dayData.stops} stops
                  </span>
                  <i
                    className={`ti ${isOpen ? "ti-chevron-up" : "ti-chevron-down"} text-gray-300 text-[18px]`}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {isOpen && hasActivities && (
                <div className="px-4 sm:px-5 pb-5 border-t border-gray-50 pt-3 space-y-0">
                  {dayData.activities.map((act, idx) => (
                    <div key={idx} className="flex gap-3 relative">
                      {idx < dayData.activities.length - 1 && (
                        <div className="absolute left-[76px] top-10 bottom-0 w-px bg-gray-100 z-0" />
                      )}
                      <div className="flex flex-col items-end w-14 flex-shrink-0 pt-2.5">
                        <span className="text-[11px] font-semibold text-gray-400 whitespace-nowrap leading-none">
                          {act.time.split(" ")[0]}
                        </span>
                        <span className="text-[10px] text-gray-300 leading-none mt-0.5">
                          {act.time.split(" ")[1]}
                        </span>
                      </div>
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 z-10 mt-1.5"
                        style={{ background: act.color }}
                      >
                        <i
                          className={`ti ${act.icon} text-[18px]`}
                          style={{ color: act.iconColor }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex-1 py-2 pb-4 min-w-0">
                        <p className="text-[14px] font-semibold text-gray-900 leading-tight">
                          {act.title}
                        </p>
                        <p className="text-[12px] text-gray-400 mt-0.5 leading-relaxed">
                          {act.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {isOpen && !hasActivities && (
                <div className="px-5 pb-5 pt-3 border-t border-gray-50">
                  <p className="text-[14px] text-gray-400 text-center py-4">
                    Detailed activities coming soon for this day.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={onBack}
        className="w-full py-3.5 rounded-2xl text-[16px] font-semibold border border-[#2A4DD0] text-[#2A4DD0] hover:bg-[#EEF0FF] transition-colors duration-150 cursor-pointer"
      >
        ← Modify & Regenerate
      </button>
    </div>
  );
}
function PlannerTab() {
  const [destination, setDestination] = useState("New Delhi (DEL)");
  const [days, setDays] = useState("7");
  const [travellers, setTravellers] = useState("Solo");
  const [style, setStyle] = useState("Culture");
  const [budget, setBudget] = useState("Budget ($50/)");
  const [interests, setInterests] = useState(
    "anime, ramen, temples, cherry blossom",
  );
  const [avoid, setAvoid] = useState("crowds, seafood....");
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const GENERATE_OPTIONS = [
    { icon: "ti-calendar-event", label: "Day-by-Day Itinerary" },
    { icon: "ti-map-pin", label: "Must-Visit Spots Only" },
    { icon: "ti-coins", label: "Budget Breakdown" },
    { icon: "ti-clock", label: "Weekend Quick Plan" },
  ];

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGenerate = () => {
    setMenuOpen(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setItinerary({
        ...SAMPLE_ITINERARY,
        destination: destination.includes("Delhi")
          ? "Tokyo, Japan"
          : destination,
        duration: `${days} Days`,
        travellers,
        style,
      });
    }, 1800);
  };

  if (itinerary) {
    return (
      <ItineraryResult data={itinerary} onBack={() => setItinerary(null)} />
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-[18px] font-semibold text-gray-900">
        AI Trip Planner
      </h2>

      <div className="bg-white rounded-2xl border border-gray-100 px-5 py-5 space-y-4">
        {/* Destination */}
        <div className="space-y-1.5">
          <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
            Destination
          </label>
          <div className="relative">
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
              placeholder="City or country"
            />
            <i
              className="ti ti-map-pin absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-[18px]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Days + Travellers — 2 col always, 4 col on lg */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
              Days
            </label>
            <input
              type="number"
              value={days}
              min={1}
              max={30}
              onChange={(e) => setDays(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
              Travellers
            </label>
            <div className="relative">
              <select
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
              >
                {TRAVELLER_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <i
                className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
              Style
            </label>
            <div className="relative">
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
              >
                {STYLE_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <i
                className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
              Budget
            </label>
            <div className="relative">
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
              >
                {BUDGET_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <i
                className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Interests + Avoid — side by side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
              Interests
            </label>
            <input
              type="text"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="anime, ramen, temples, cherry blossom"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
              Avoid
            </label>
            <input
              type="text"
              value={avoid}
              onChange={(e) => setAvoid(e.target.value)}
              placeholder="crowds, seafood...."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Generate Button with Dropdown — moved inside card for alignment */}
        <div className="relative" ref={menuRef}>
          <div
            className="flex rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
            }}
          >
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 py-3.5 text-[16px] font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer active:brightness-90 transition-all"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin w-5 h-5 text-white"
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
                  Generating Itinerary...
                </>
              ) : (
                <>
                  <img
                    src={askAI}
                    alt=""
                    className="w-5 h-5 invert brightness-0"
                  />
                  Generate AI Itinerary
                </>
              )}
            </button>
            <div className="w-px bg-white/20 my-2" />
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              disabled={loading}
              className="px-3.5 flex items-center justify-center text-white/80 hover:text-white disabled:opacity-70 cursor-pointer active:brightness-90 transition-all"
              aria-label="More generation options"
            >
              <IoMdArrowDropdown
                size={24}
                className={`transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {menuOpen && (
            <div className="absolute bottom-[calc(100%+8px)] right-0 w-full bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-black/[0.06] py-1.5 z-50">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-4 pt-2 pb-1.5">
                Generate as
              </p>
              {GENERATE_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  onClick={handleGenerate}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <i
                    className={`ti ${opt.icon} text-[17px] text-[#2A4DD0]`}
                    aria-hidden="true"
                  />
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Packing Tab ──────────────────────────────────────────────────────────────
const TRAVEL_STYLE_OPTIONS = [
  "Budget",
  "Mid-range",
  "Luxury",
  "Backpacker",
  "Business",
];
const SAMPLE_CHECKLIST = [
  {
    id: "clothing",
    category: "Clothing",
    icon: "ti-shirt",
    iconBg: "#EEF0FF",
    iconColor: "#2A4DD0",
    items: [
      {
        id: "c1",
        label: "Breathable T-shirts x5",
        note: "August is hot & humid",
      },
      { id: "c2", label: "Comfortable walking shoes", note: "10km+ daily!" },
      { id: "c3", label: "Compact rain jacket / umbrella", note: "" },
      { id: "c4", label: "Smart casual for nice restaurants", note: "" },
      {
        id: "c5",
        label: "Slip-on shoes",
        note: "Many temples require removal",
      },
    ],
  },
  {
    id: "tech",
    category: "Tech & Travel",
    icon: "ti-device-mobile",
    iconBg: "#EEF0FF",
    iconColor: "#2A4DD0",
    items: [
      { id: "t1", label: "Universal power adapter", note: "Japan uses Type A" },
      { id: "t2", label: "Portable charger 20,000mAh", note: "" },
      { id: "t3", label: "Pocket WiFi", note: "pre-book — ¥700/day" },
    ],
  },
  {
    id: "health",
    category: "Health & Wellness",
    icon: "ti-pill",
    iconBg: "#EEF0FF",
    iconColor: "#2A4DD0",
    items: [
      {
        id: "h1",
        label: "Prescription medications (x14 days)",
        note: "x14 days",
      },
      { id: "h2", label: "Sunscreen SPF 50+", note: "Very strong UV in Aug" },
      { id: "h3", label: "Blister pads — you WILL walk a lot!", note: "" },
    ],
  },
  {
    id: "documents",
    category: "Documents",
    icon: "ti-file-text",
    iconBg: "#EEF0FF",
    iconColor: "#2A4DD0",
    items: [
      { id: "d1", label: "Passport + 2 color copies", note: "" },
      {
        id: "d2",
        label: "Travel insurance card + emergency numbers",
        note: "",
      },
      { id: "d3", label: "Yen cash ¥30,000", note: "Many places cash-only" },
      { id: "d4", label: "Suica IC Card", note: "Pre-loaded with ¥5,000" },
      { id: "d5", label: "Small day backpack", note: "30L max" },
    ],
  },
];

function PackingTab() {
  const [destination, setDestination] = useState("Tokyo, Japan");
  const [duration, setDuration] = useState("14 days");
  const [travelStyle, setTravelStyle] = useState("Mid-range");
  const [specialNeeds, setSpecialNeeds] = useState("Medication, baby gear....");
  const [loading, setLoading] = useState(false);
  const [checklist, setChecklist] = useState(null);
  const [checked, setChecked] = useState({});

  const handleGenerate = () => {
    setLoading(true);
    setChecked({});
    setTimeout(() => {
      setLoading(false);
      setChecklist(SAMPLE_CHECKLIST);
    }, 1800);
  };

  const toggleCheck = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const countChecked = (items) =>
    items.filter((item) => checked[item.id]).length;

  if (checklist) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[21px] font-bold text-gray-900">
            Your Checklist
          </h2>
          <button
            onClick={() => setChecklist(null)}
            className="text-[14px] text-[#2A4DD0] font-semibold cursor-pointer hover:underline"
          >
            Regenerate
          </button>
        </div>

        {/* 2-col grid on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {checklist.map((cat) => {
            const done = countChecked(cat.items);
            const total = cat.items.length;

            return (
              <div key={cat.id} className="space-y-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: cat.iconBg }}
                    >
                      <i
                        className={`ti ${cat.icon} text-[16px]`}
                        style={{ color: cat.iconColor }}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-[16px] font-bold text-[#2A4DD0]">
                      {cat.category}
                    </span>
                  </div>
                  <span className="text-[14px] font-semibold text-gray-400">
                    {done} / {total}
                  </span>
                </div>

                <div className="space-y-0">
                  {cat.items.map((item, idx) => {
                    const isChecked = !!checked[item.id];
                    return (
                      <div key={item.id}>
                        <button
                          onClick={() => toggleCheck(item.id)}
                          className="w-full flex items-start gap-3 py-3 cursor-pointer group text-left"
                        >
                          <div
                            className={`w-5 h-5 rounded-md border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all duration-150
                              ${isChecked ? "border-[#22c55e]" : "border-gray-300 group-hover:border-[#2A4DD0]"}`}
                          >
                            {isChecked && (
                              <svg
                                width="11"
                                height="9"
                                viewBox="0 0 11 9"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M1 4L4 7.5L10 1"
                                  stroke="#22c55e"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-[15px] font-medium leading-snug transition-colors ${isChecked ? "line-through text-gray-400" : "text-gray-900"}`}
                            >
                              {item.label}
                            </p>
                            {item.note ? (
                              <p className="text-[13px] text-gray-400 mt-0.5">
                                {item.note}
                              </p>
                            ) : null}
                          </div>
                        </button>
                        {idx < cat.items.length - 1 && (
                          <div className="ml-8 border-t border-gray-100" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 border-t border-gray-100" />
              </div>
            );
          })}
        </div>

        {/* Overall progress */}
        <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-gray-700">
              Overall Progress
            </span>
            <span className="text-[14px] font-bold text-[#2A4DD0]">
              {Object.values(checked).filter(Boolean).length} /{" "}
              {checklist.reduce((acc, cat) => acc + cat.items.length, 0)} packed
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2A4DD0] transition-all duration-300"
              style={{
                width: `${
                  (Object.values(checked).filter(Boolean).length /
                    checklist.reduce((acc, cat) => acc + cat.items.length, 0)) *
                  100
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-[18px] font-semibold text-gray-900">Packing</h2>

      <div className="bg-white rounded-2xl border-2 border-[#2A4DD0]/20 px-5 py-5 space-y-4">
        {/* Destination + Duration + Style — responsive grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-gray-400 tracking-widest uppercase">
              Destination
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
              placeholder="Tokyo, Japan"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-bold text-gray-400 tracking-widest uppercase">
              Duration
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
              placeholder="14 days"
            />
          </div>
          <div className="space-y-1.5 col-span-2 md:col-span-1">
            <label className="text-[12px] font-bold text-gray-400 tracking-widest uppercase">
              Travel Style
            </label>
            <div className="relative">
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
              >
                {TRAVEL_STYLE_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <i
                className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[12px] font-bold text-gray-400 tracking-widest uppercase">
            Special Needs
          </label>
          <input
            type="text"
            value={specialNeeds}
            onChange={(e) => setSpecialNeeds(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
            placeholder="Medication, baby gear...."
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white transition-all duration-150 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70"
          style={{
            background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
          }}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin w-5 h-5 text-white"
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
              Generating List...
            </>
          ) : (
            "AI Generate List"
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Main Plan Page ───────────────────────────────────────────────────────────
export default function Plan() {
  const location = useLocation();
  const navigate = useNavigate();

  const getInitialTab = () => {
    if (location.state?.tab === "planner") return "Planner";

    if (location.state?.tab === "flights") return "Flights";

    if (location.state?.tab === "stays") return "Stays";

    if (location.state?.tab === "packing") return "Packing";
    
    return "Flights";
  };

  const [activeTab, setActiveTab] = useState(getInitialTab());
  const [from, setFrom] = useState("New Delhi (DEL)");
  const [to, setTo] = useState("Tokyo (NRT)");
  const [depart, setDepart] = useState("2025-12-08");
  const [returnDate, setReturnDate] = useState("2025-12-21");
  const [flightClass, setFlightClass] = useState("Economy");
  const [passengers, setPassengers] = useState("Adult");

  const [view, setView] = useState("form");
  const [selectedFlight, setSelectedFlight] = useState(null);

  if (view === "results") {
    return (
      <FlightResults
        from={from}
        to={to}
        onBack={() => setView("form")}
        onBook={(flight) => {
          setSelectedFlight(flight);
          setView("booking");
        }}
      />
    );
  }

  if (view === "booking" && selectedFlight) {
    return (
      <BookingPage flight={selectedFlight} onBack={() => setView("results")} />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          aria-label="Go back to home"
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer flex-shrink-0"
        >
          <IoArrowBackSharp size={20} className="text-gray-600" />
        </button>
        <h1 className="text-[19px] font-semibold text-gray-900 tracking-tight flex-1 text-center pr-9">
          Plan Trip
        </h1>
      </div>

      {/* Tabs — scrollable on mobile, centered & pill on desktop */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6">
        <div className="flex gap-1 overflow-x-auto no-scrollbar py-3 justify-center">
          {TABS.map(({ label, image }) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all duration-150 whitespace-nowrap cursor-pointer flex-shrink-0
          ${
            activeTab === label
              ? "bg-[#2A4DD0] text-white shadow-sm"
              : "text-gray-500 bg-gray-50 hover:bg-gray-100 hover:text-gray-700"
          }`}
            >
              <img
                src={image}
                alt=""
                className="w-4 h-4"
                style={{
                  filter:
                    activeTab === label
                      ? "brightness(0) invert(1)"
                      : "brightness(0) saturate(100%) invert(40%) sepia(10%) saturate(400%) hue-rotate(180deg)",
                }}
              />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 py-6 pb-28 max-w-2xl mx-auto">
        {/* ── Flights Tab ── */}
        {activeTab === "Flights" && (
          <div className="space-y-4">
            <h2 className="text-[18px] font-semibold text-gray-900">Flights</h2>

            {/* From / To — stack on mobile, side-by-side on sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                  From
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
                    placeholder="City or airport"
                  />
                  <i
                    className="ti ti-map-pin absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-[18px]"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                  To
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all placeholder:text-gray-400"
                    placeholder="City or airport"
                  />
                  <i
                    className="ti ti-map-pin absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-[18px]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Depart / Return */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                  Depart
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={depart}
                    onChange={(e) => setDepart(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-[14px] sm:text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
                  />
                  <i
                    className="ti ti-calendar absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                  Return
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-[14px] sm:text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
                  />
                  <i
                    className="ti ti-calendar absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Class / Passengers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                  Class
                </label>
                <div className="relative">
                  <select
                    value={flightClass}
                    onChange={(e) => setFlightClass(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
                  >
                    {CLASS_OPTIONS.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <i
                    className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                  Passengers
                </label>
                <div className="relative">
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none cursor-pointer"
                  >
                    {PASSENGER_OPTIONS.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                  <i
                    className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setView("results")}
              className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white transition-all duration-150 active:scale-[0.98] cursor-pointer mt-2"
              style={{
                background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
              }}
            >
              Search Flights
            </button>
          </div>
        )}

        {activeTab === "Stays" && <StaysTab />}
        {activeTab === "Planner" && <PlannerTab />}
        {activeTab === "Packing" && <PackingTab />}
      </div>
    </div>
  );
}
