import { useState } from "react";
import { IoArrowBackSharp } from "react-icons/io5";
import visa from "../assets/visa (1).svg";
import docs from "../assets/docs.svg";
import insurance from "../assets/insurance.svg";
import sos from "../assets/sos.svg";
import ask_ai from "../assets/ask_ai.svg";
import passport from "../assets/passport_India.svg";
import japan from "../assets/japan Tourist Visa.svg";
import sheild from "../assets/Shield Premium Insurance.svg";
import covid from "../assets/COVID-19 Vaccination.svg";
import flight from "../assets/Flight tickets.svg";
import hotel from "../assets/Hotel Booking.svg";
import tourist from "../assets/tourist_help.svg";
import lukes from "../assets/st_lukes_hosp.svg";
import indian from "../assets/indian_embassy.svg";
import fire from "../assets/fire.svg";
import ambulance from "../assets/ambulance.svg";
import police from "../assets/police.svg";
import headache from "../assets/headache.svg";
import lost from "../assets/lost.svg";
import fire1 from "../assets/fire (1).svg";
import callPolice from "../assets/call_the_police.svg";
import doctor from "../assets/need_doctor.svg";
import help from "../assets/help.svg";
import { useLocation } from "react-router-dom";

const visaData = {
  "IN-JP": {
    from: "India",
    to: "Japan",
    required: true,
    desc: "Indian passport holders require a valid tourist visa before travel. Apply at the Japanese Embassy in New Delhi or Chennai.",
    processing: "5-7 days",
    fee: "$30",
    maxStay: "90 days",
    docs: [
      "Valid passport (6+ months remaining validity)",
      "Completed visa application form + 2 photos",
      "Bank statements (last 3 months, min ₹2L balance)",
      "Return flight tickets (confirmed booking)",
      "Hotel booking confirmation for all nights",
      "Leave letter from employer / business proof",
    ],
    tips: [
      "Apply 4–6 weeks before travel for safety margin",
      "Japan visas have near 99% approval rate for Indian tourists",
      "VFS Global centers handle Japan visa in major Indian cities",
    ],
    embassy: {
      name: "Japanese Embassy India",
      addr: "4/50-G, Shantipath, Chanakyapuri, New Delhi",
      phone: "+91-11-2687-6564",
      hours: "Mon–Fri 9:30–12:30",
    },
  },
  "IN-US": {
    from: "India",
    to: "United States",
    required: true,
    desc: "Indian citizens require a B1/B2 visitor visa to enter the United States for tourism or business purposes.",
    processing: "3-5 weeks",
    fee: "$185",
    maxStay: "180 days",
    docs: [
      "Valid passport (6+ months validity)",
      "DS-160 application form",
      "Passport-size photograph",
      "Proof of financial support",
      "Travel itinerary",
      "Ties to home country evidence",
    ],
    tips: [
      "Schedule your interview as early as possible",
      "Demonstrate strong ties to India during interview",
      "EVUS enrollment required before travel",
    ],
    embassy: {
      name: "US Embassy New Delhi",
      addr: "Shantipath, Chanakyapuri, New Delhi 110021",
      phone: "+91-11-2419-8000",
      hours: "Mon–Fri 8:00–17:00",
    },
  },
  "IN-GB": {
    from: "India",
    to: "United Kingdom",
    required: true,
    desc: "Indian passport holders must obtain a Standard Visitor Visa before travelling to the UK.",
    processing: "3 weeks",
    fee: "£115",
    maxStay: "180 days",
    docs: [
      "Valid passport",
      "Completed online application",
      "Biometric enrolment",
      "Bank statements (last 6 months)",
      "Proof of accommodation",
      "Employment and income proof",
    ],
    tips: [
      "Apply online via UK Visas & Immigration",
      "Biometrics appointment at VFS Global",
      "Decision usually within 3 weeks",
    ],
    embassy: {
      name: "UK Visa Application Centre",
      addr: "VFS Global, multiple cities",
      phone: "+91-22-67866000",
      hours: "Mon–Fri 8:00–15:00",
    },
  },
  "IN-AU": {
    from: "India",
    to: "Australia",
    required: true,
    desc: "Indian citizens need a Visitor Visa (subclass 600) for tourism or business visitor activities in Australia.",
    processing: "1-4 weeks",
    fee: "AUD 190",
    maxStay: "90 days",
    docs: [
      "Valid passport",
      "Completed online application",
      "Health insurance",
      "Bank statements",
      "Travel itinerary",
      "Character declaration",
    ],
    tips: [
      "Apply online via ImmiAccount",
      "Provide complete financial documentation",
      "Health examination may be required",
    ],
    embassy: {
      name: "Australian High Commission",
      addr: "1/50G Shantipath, Chanakyapuri, New Delhi",
      phone: "+91-11-4139-9900",
      hours: "Mon–Fri 9:00–12:00",
    },
  },
};

const routes = [
  { from: "IN", to: "JP", label: "IN → JP" },
  { from: "IN", to: "US", label: "IN → US" },
  { from: "IN", to: "GB", label: "IN → GB" },
  { from: "IN", to: "AU", label: "IN → AU" },
];

const passportOptions = [
  { value: "IN", label: "IN — India" },
  { value: "PK", label: "PK — Pakistan" },
  { value: "SG", label: "SG — Singapore" },
  { value: "US", label: "US — USA" },
  { value: "GB", label: "GB — UK" },
  { value: "AU", label: "AU — Australia" },
];

const destinationOptions = [
  { value: "JP", label: "Japan (TYO)" },
  { value: "US", label: "USA (NYC)" },
  { value: "GB", label: "UK (LON)" },
  { value: "AU", label: "Australia (SYD)" },
];

const DOCUMENTS = [
  {
    id: 1,
    name: "Passport — India",
    sub: "Valid until Apr 2031 · No. JI234567",
    image: passport,
    bg: "#E8F0FF",
    status: "valid",
  },
  {
    id: 2,
    name: "Japan Tourist Visa",
    sub: "Approved · Valid 90 days",
    image: japan,
    bg: "#FFF0E8",
    status: "valid",
  },
  {
    id: 3,
    name: "Shield Premium Insurance",
    sub: "Active · Policy #SH2025-84921",
    image: sheild,
    bg: "#E8F5E9",
    status: "valid",
  },
  {
    id: 4,
    name: "COVID-19 Vaccination",
    sub: "Booster due within 30 days",
    image: covid,
    bg: "#FFF8E1",
    status: "warning",
  },
  {
    id: 5,
    name: "Flight Tickets",
    sub: "Confirmed · AI-306 · Aug 15",
    image: flight,
    bg: "#F3E8FF",
    status: "valid",
  },
  {
    id: 6,
    name: "Hotel Booking",
    sub: "Confirmed · Dormy Inn · 14 nights",
    image: hotel,
    bg: "#FFE4E4",
    status: "valid",
  },
];

const EMERGENCY_NUMBERS = [
  { label: "Police", number: "110", image: police },
  { label: "Ambulance", number: "119", image: ambulance },
  { label: "Fire", number: "119", image: fire },
  { label: "India Embassy", number: "03-3262-2391", image: indian },
  { label: "St. Luke's Hosp", number: "03-3541-5151", image: lukes },
  { label: "Tourist Help", number: "03-3201-3331", image: tourist },
];

const EMERGENCY_PHRASES = [
  { phrase: "Tasukete!", meaning: "Help!", image: help },
  {
    phrase: "Isha ga hitsuyou desu",
    meaning: "I need a doctor",
    image: doctor,
  },
  {
    phrase: "Keisatsu wo yonde kudasai",
    meaning: "Call the police",
    image: callPolice,
  },
  { phrase: "Kaji da!", meaning: "Fire!", image: fire1 },
  { phrase: "Mayoimashita", meaning: "I am lost", image: lost },
  { phrase: "Atama ga itai", meaning: "I have a headache", image: headache },
];

// ── Shared select style ────────────────────────────────────────────────────────
const selectCls =
  "w-full border border-gray-200 rounded-xl px-4 py-3 text-[15px] text-gray-800 outline-none focus:border-[#2A4DD0] focus:ring-2 focus:ring-[#2A4DD0]/10 transition-all appearance-none bg-gray-50 cursor-pointer";

// ── Docs Tab ───────────────────────────────────────────────────────────────────
function DocsTab() {
  const [toast, setToast] = useState(false);

  const handleDownload = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="bg-white rounded-2xl border-2 border-[#2A4DD0]/20 px-5 py-5">
        <h2 className="text-[18px] font-bold text-gray-900 mb-4">
          Document Wallet
        </h2>
        {DOCUMENTS.map((doc, i) => (
          <div key={doc.id}>
            <div className="flex items-center gap-3 py-3">
              <div
                className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: doc.bg }}
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-9 h-9 object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-gray-900 truncate">
                  {doc.name}
                </p>
                <p
                  className={`text-[12px] mt-0.5 ${doc.status === "warning" ? "text-orange-500" : "text-gray-400"}`}
                >
                  {doc.sub}
                </p>
              </div>
              {doc.status === "valid" ? (
                <svg
                  className="flex-shrink-0"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="11" cy="11" r="11" fill="#22c55e" />
                  <path
                    d="M6.5 11.5L9.5 14.5L15.5 8"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <span className="text-[11px] font-bold text-orange-500 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full flex-shrink-0 whitespace-nowrap">
                  Due Soon
                </span>
              )}
            </div>
            {i < DOCUMENTS.length - 1 && <div className="h-px bg-gray-100" />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 px-5 py-5 space-y-2">
        <h3 className="text-[17px] font-bold text-gray-900">
          Tokyo Offline Pack
        </h3>
        <p className="text-[14px] text-gray-500 leading-relaxed">
          Download maps, metro lines, emergency contacts, and phrasebook for
          offline use — works with no internet!
        </p>
        <button
          onClick={handleDownload}
          className="w-full mt-2 py-3.5 rounded-2xl text-[16px] font-semibold text-white flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
          }}
        >
          <i className="ti ti-download text-[19px]" aria-hidden="true" />
          Download Tokyo Pack (248 MB)
        </button>
      </div>

      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-[14px] font-medium px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2 whitespace-nowrap">
          <i
            className="ti ti-download text-[16px] text-[#4A9FFF]"
            aria-hidden="true"
          />
          Downloading Tokyo Pack...
          <button
            onClick={() => setToast(false)}
            className="ml-2 text-white/50 hover:text-white cursor-pointer"
          >
            <i className="ti ti-x text-[14px]" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

// ── SOS Tab ────────────────────────────────────────────────────────────────────
function SOSTab() {
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    setTimeout(() => setSosActive(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* SOS Button */}
      <div className="bg-white rounded-2xl border border-gray-100 px-5 py-8 flex flex-col items-center space-y-4">
        <p className="text-[17px] font-bold text-gray-900">
          Tap to Activate Emergency Alert
        </p>
        <p className="text-[13px] text-gray-400 text-center">
          Notifies emergency services · Shares GPS · Alerts your emergency
          contacts
        </p>
        <div className="relative flex items-center justify-center my-4">
          <div
            className={`absolute w-44 h-44 rounded-full bg-red-200 opacity-40 ${sosActive ? "animate-ping" : ""}`}
          />
          <div className="absolute w-36 h-36 rounded-full bg-red-300 opacity-30" />
          <button
            onClick={handleSOS}
            className="relative w-28 h-28 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 transition-all cursor-pointer flex items-center justify-center shadow-xl shadow-red-300"
          >
            <span className="text-white text-[22px] font-black tracking-widest">
              SOS
            </span>
          </button>
        </div>
        {sosActive && (
          <p className="text-[14px] font-semibold text-red-600 animate-pulse">
            🚨 Sending SOS Alert...
          </p>
        )}
      </div>

      {/* Emergency Numbers */}
      <div>
        <h3 className="text-[17px] font-bold text-gray-900 mb-3">
          Japan Emergency Numbers
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
          {EMERGENCY_NUMBERS.map(({ label, number, image }) => (
            <a
              key={label}
              href={`tel:${number}`}
              className="bg-white rounded-2xl border border-gray-100 py-4 px-2 flex flex-col items-center gap-2 hover:border-[#2A4DD0]/30 transition-all cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-[#EEF0FF] flex items-center justify-center">
                <img src={image} alt="" className="w-7 h-7" />
              </div>
              <p className="text-[12px] font-semibold text-gray-700 text-center leading-tight">
                {label}
              </p>
              <p className="text-[12px] text-[#2A4DD0] font-bold text-center">
                {number}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* Emergency Phrases */}
      <div className="bg-white rounded-2xl border border-gray-100 px-5 py-5 space-y-3">
        <h3 className="text-[17px] font-bold text-gray-900">
          Emergency Phrases
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
          {EMERGENCY_PHRASES.map((p, i) => (
            <div key={i} className="flex items-start gap-3 py-2">
              <img
                src={p.image}
                alt=""
                className="w-8 h-8 flex-shrink-0 mt-0.5"
              />
              <p className="text-[14px] text-gray-700">
                <span className="font-bold text-gray-900">{p.phrase}</span>
                {" — "}
                {p.meaning}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main Safety Page ───────────────────────────────────────────────────────────
const Safety = () => {
  const location = useLocation();

  const getInitialTab = () => {
    if (location.state?.tab === "sos") return "sos";
    if (location.state?.tab === "visa") return "visa";
    return "visa";
  };

  const [activeTab, setActiveTab] = useState(getInitialTab());
  const [passportVal, setPassportVal] = useState("IN");
  const [destination, setDestination] = useState("JP");
  const [purpose, setPurpose] = useState("Tourism");
  const [duration, setDuration] = useState("16");
  const [result, setResult] = useState(visaData["IN-JP"]);
  const [selectedPlan, setSelectedPlan] = useState("premium");

  const tabs = [
    { id: "visa", label: "Visa", image: visa },
    { id: "insurance", label: "Insurance", image: insurance },
    { id: "docs", label: "Docs", image: docs },
    { id: "sos", label: "SOS", image: sos },
  ];

  const handleRoute = (from, to) => {
    setPassportVal(from);
    setDestination(to);
    setResult(visaData[`${from}-${to}`] || null);
  };

  const handleCheck = () => {
    setResult(visaData[`${passportVal}-${destination}`] || null);
  };

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      {/* HEADER */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-4">
        <button
          onClick={() => window.history.back()}
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer flex-shrink-0"
        >
          <IoArrowBackSharp size={20} className="text-gray-600" />
        </button>
        <h1 className="text-[19px] font-semibold text-gray-900 tracking-tight flex-1 text-center pr-9">
          Safety
        </h1>
      </div>

      {/* TABS — FIXED: justify-center + smaller padding to prevent overflow on mobile */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6">
        <div className="flex gap-1 overflow-x-auto no-scrollbar py-3 justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all duration-150 whitespace-nowrap cursor-pointer flex-shrink-0
                ${
                  activeTab === tab.id
                    ? "bg-[#2A4DD0] text-white shadow-sm"
                    : "text-gray-500 bg-gray-50 hover:bg-gray-100 hover:text-gray-700"
                }`}
            >
              <img
                src={tab.image}
                alt=""
                className="w-4 h-4"
                style={{
                  filter:
                    activeTab === tab.id
                      ? "brightness(0) invert(1)"
                      : "brightness(0) saturate(100%) invert(40%) sepia(10%) saturate(400%) hue-rotate(180deg)",
                }}
              />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="px-4 sm:px-6 py-6 pb-28 max-w-4xl mx-auto">
        {/* ── VISA TAB ── */}
        {activeTab === "visa" && (
          <div className="space-y-5">
            {/* Visa Checker form */}
            <div className="bg-white rounded-2xl border-2 border-[#2A4DD0]/30 px-5 py-5 space-y-4">
              <h2 className="text-[19px] font-bold text-gray-900 text-center">
                Visa Checker
              </h2>

              {/* Quick route pills */}
              <div className="flex flex-wrap justify-center gap-2">
                {routes.map((r) => {
                  const active = passportVal === r.from && destination === r.to;
                  return (
                    <button
                      key={r.label}
                      onClick={() => handleRoute(r.from, r.to)}
                      className={`px-4 py-1.5 rounded-full text-[14px] font-medium transition-all cursor-pointer border
                        ${active ? "bg-[#2A4DD0] text-white border-[#2A4DD0]" : "bg-white text-gray-500 border-gray-200 hover:border-[#2A4DD0]/40 hover:text-gray-700"}`}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>

              {/* Passport + Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                    Your Passport
                  </label>
                  <div className="relative">
                    <select
                      value={passportVal}
                      onChange={(e) => setPassportVal(e.target.value)}
                      className={selectCls}
                    >
                      {passportOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <i className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                    Destination
                  </label>
                  <div className="relative">
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className={selectCls}
                    >
                      {destinationOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <i className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Purpose + Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                    Purpose
                  </label>
                  <div className="relative">
                    <select
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className={selectCls}
                    >
                      <option>Tourism</option>
                      <option>Business</option>
                      <option>Study</option>
                      <option>Work</option>
                    </select>
                    <i className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-semibold text-gray-400 tracking-widest uppercase">
                    Duration (days)
                  </label>
                  <div className="relative">
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className={selectCls}
                    >
                      {["7", "14", "16", "30", "60", "90"].map((d) => (
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                    <i className="ti ti-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-[18px] pointer-events-none" />
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheck}
                className="w-full py-3.5 rounded-2xl text-[16px] font-semibold text-white transition-all duration-150 active:scale-[0.98] cursor-pointer"
                style={{
                  background:
                    "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
                }}
              >
                Check Visa Requirements
              </button>
            </div>

            {/* Results */}
            {result && (
              <div className="space-y-4">
                {/* Header card */}
                <div className="bg-white rounded-2xl border border-gray-100 px-5 py-5">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h2 className="text-[20px] font-bold text-gray-900">
                      {result.from} → {result.to}
                    </h2>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[13px] font-semibold flex-shrink-0">
                      Visa Required
                    </span>
                  </div>
                  <div className="border-l-4 border-[#2A4DD0] bg-gray-50 rounded-xl px-4 py-3 mb-4">
                    <p className="text-[14px] text-gray-600 leading-relaxed">
                      {result.desc}
                    </p>
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Processing", value: result.processing },
                      { label: "Visa Fee", value: result.fee },
                      { label: "Max Stay", value: result.maxStay },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        className="bg-gray-50 rounded-xl px-3 py-4 text-center"
                      >
                        <p className="text-[11px] uppercase text-gray-400 mb-1">
                          {label}
                        </p>
                        <p className="text-[#2A4DD0] font-bold text-[15px]">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Docs + Tips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl border border-gray-100 px-5 py-5">
                    <h3 className="text-[16px] font-bold text-gray-900 mb-4">
                      📋 Required Documents
                    </h3>
                    <div className="space-y-3">
                      {result.docs.map((doc, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-[#2A4DD0] mt-0.5 flex-shrink-0 text-[16px]">
                            ✓
                          </span>
                          <p className="text-[14px] text-gray-600 leading-snug">
                            {doc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-gray-100 px-5 py-5 space-y-4">
                    <h3 className="text-[16px] font-bold text-gray-900">
                      💡 Pro Tips
                    </h3>
                    <div className="space-y-3">
                      {result.tips.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#2A4DD0] mt-2 flex-shrink-0" />
                          <p className="text-[14px] text-gray-600 leading-snug">
                            {tip}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-blue-50 rounded-xl px-4 py-3 border border-blue-100">
                      <p className="text-[14px] text-[#2A4DD0] font-semibold mb-1">
                        {result.embassy.name}
                      </p>
                      <p className="text-[13px] text-blue-600 leading-6">
                        📍 {result.embassy.addr}
                        <br />
                        📞 {result.embassy.phone}
                        <br />
                        🕐 {result.embassy.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── INSURANCE TAB ── */}
        {activeTab === "insurance" && (
          <div className="space-y-5">
            <div className="text-center">
              <h2 className="text-[21px] font-bold text-gray-900">
                Travel Insurance
              </h2>
              <p className="text-[14px] text-gray-500 mt-1">
                Choose the best protection plan for your trip.
              </p>
            </div>

            {/* Plans */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  id: "essential",
                  title: "Essential Cover",
                  subtitle: "Basic protection",
                  price: "$24.99",
                  features: [
                    "Medical up to $100,000",
                    "Trip cancellation cover",
                    "Lost/delayed baggage",
                    "24/7 helpline",
                  ],
                },
                {
                  id: "premium",
                  title: "Shield Premium",
                  subtitle: "Best for Japan travel",
                  price: "$48.99",
                  recommended: true,
                  features: [
                    "Medical up to $500,000",
                    "Emergency evacuation worldwide",
                    "Trip cancellation + delay compensation",
                    "Electronics cover up to $2,000",
                    "Typhoon / natural disaster cover",
                    "24/7 medical concierge hotline",
                  ],
                },
                {
                  id: "adventure",
                  title: "Adventure Max",
                  subtitle: "Extreme sports included",
                  price: "$79.99",
                  features: [
                    "Medical + adventure sports cover",
                    "Mountain rescue + helicopter",
                    "All premium features included",
                  ],
                },
              ].map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`rounded-2xl px-5 py-5 cursor-pointer transition-all duration-200 relative border-2
                    ${
                      selectedPlan === plan.id
                        ? "bg-white border-[#2A4DD0] shadow-lg scale-[1.01]"
                        : "bg-white border-gray-100 shadow-sm hover:shadow-md"
                    }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-3 left-4 bg-[#2A4DD0] text-white px-3 py-1 rounded-full text-[12px] font-semibold shadow-md">
                      ✨ AI Recommended For Japan
                    </div>
                  )}
                  <div
                    className={`flex items-start justify-between mb-4 gap-2 ${plan.recommended ? "mt-3" : ""}`}
                  >
                    <div className="min-w-0">
                      <h3 className="text-[17px] font-bold text-gray-900">
                        {plan.title}
                      </h3>
                      <p className="text-[13px] text-gray-400 mt-0.5">
                        {plan.subtitle}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-[24px] font-bold text-[#2A4DD0]">
                        {plan.price}
                      </p>
                      <p className="text-[12px] text-gray-400">per trip</p>
                    </div>
                  </div>
                  <div className="space-y-2.5 mb-5">
                    {plan.features.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-[11px] mt-0.5 flex-shrink-0">
                          ✓
                        </div>
                        <p className="text-[14px] text-gray-600 leading-snug">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button
                    className={`w-full py-3 rounded-xl text-[15px] font-semibold transition-all cursor-pointer
                      ${
                        selectedPlan === plan.id
                          ? "text-white"
                          : "bg-gray-100 hover:bg-[#2A4DD0] hover:text-white text-[#2A4DD0]"
                      }`}
                    style={
                      selectedPlan === plan.id
                        ? {
                            background:
                              "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
                          }
                        : {}
                    }
                  >
                    {selectedPlan === plan.id ? "Selected ✓" : "Select Plan"}
                  </button>
                </div>
              ))}
            </div>

            {/* AI Reasoning */}
            <div className="bg-white rounded-2xl border-l-4 border-[#2A4DD0] px-5 py-4">
              <div className="flex items-center gap-2 mb-2">
                <img src={ask_ai} alt="AI" className="w-6 h-6" />
                <h3 className="text-[#2A4DD0] font-bold uppercase tracking-widest text-[12px]">
                  AI Reasoning
                </h3>
              </div>
              <p className="text-[14px] text-gray-600 leading-relaxed">
                Japan has high medical costs — a single hospitalization can cost
                $10,000+. Shield Premium at $48.99 gives you the peace of mind
                needed for 14 days. The electronics cover also protects your
                camera/laptop. Essential is not enough for a 2-week trip.
              </p>
            </div>
          </div>
        )}

        {/* ── DOCS TAB ── */}
        {activeTab === "docs" && <DocsTab />}

        {/* ── SOS TAB ── */}
        {activeTab === "sos" && <SOSTab />}
      </div>
    </div>
  );
};
export default Safety;
