import { useState } from "react";
import { TfiBell } from "react-icons/tfi";
import { NavLink, useNavigate } from "react-router-dom";
import vector2 from "../assets/Vector (2).svg";
import map from "../assets/map_9084318 1.svg";
import Vector1 from "../assets/Vector (1).svg";
import home from "../assets/home_1946436 1.svg";
import voyara from "../assets/Group 17.svg";

const NAV_LINKS = [
  { label: "Home", icon: "ti-home", path: "/" },
  { label: "Plan", icon: "ti-map-2", path: "/plan" },
  { label: "Navigate", icon: "ti-planet", path: "/navigate" },
  { label: "Safety", icon: "ti-shield-check", path: "/safety" },
  { label: "Voyara AI", icon: "ti-robot", path: "/voyara-ai", badge: "NEW" },
];

const MOBILE_TABS = [
  { label: "Home", image: home, path: "/" },
  { label: "Plan", image: Vector1, path: "/plan" },
  { label: "Voyara AI", image: map, path: "/voyara-ai", center: true },
  { label: "Navigate", image: vector2, path: "/navigate" },
  { label: "Safety", image: voyara, path: "/safety" },
];

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────────
          DESKTOP (lg+): Full navbar with all links visible, no hamburger
      ───────────────────────────────────────────────────────────────── */}
      <nav className="hidden lg:flex w-full bg-[#0B1F4E] sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto h-16 flex items-center px-8 w-full">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 flex-shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #4A9FFF 0%, #7B6FFF 100%)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 2L15.5 14.5H2.5L9 2Z"
                  fill="white"
                  fillOpacity="0.9"
                />
                <circle cx="9" cy="10" r="2.5" fill="white" fillOpacity="0.5" />
              </svg>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">
              Voyara
            </span>
          </NavLink>

          {/* All Nav Links visible */}
          <div className="flex items-center gap-1 ml-12 flex-1">
            {NAV_LINKS.map(({ label, icon, path, badge }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer
                  ${
                    isActive
                      ? "text-white bg-white/[0.12]"
                      : "text-white/65 hover:text-white hover:bg-white/[0.08]"
                  }`
                }
              >
                <i className={`ti ${icon} text-base`} aria-hidden="true" />
                {label}
                {badge && (
                  <span className="text-[10px] font-semibold bg-[#4A9FFF] text-white px-1.5 py-0.5 rounded-full leading-none">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-lg px-3 h-9 w-48 hover:bg-white/[0.14] hover:border-white/25 transition-colors duration-200">
              <i
                className="ti ti-search text-[15px] text-white/50"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                style={{ caretColor: "white" }}
                className="bg-transparent text-[13px] text-white outline-none border-none w-full cursor-text"
              />
            </div>
            <button
              onClick={() => navigate("/notifications")}
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-lg bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/70 hover:bg-white/[0.14] hover:text-white transition-colors duration-150 cursor-pointer"
            >
              <TfiBell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#0B1F4E]" />
            </button>
            <div className="w-px h-7 bg-white/[0.12] mx-1" />
            <button
              aria-label="Profile menu"
              className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-xl border border-white/10 bg-white/[0.07] hover:bg-white/[0.13] transition-colors duration-150 cursor-pointer"
            >
              <div
                className="w-[30px] h-[30px] rounded-[7px] flex items-center justify-center text-xs font-bold text-white tracking-wide"
                style={{
                  background: "linear-gradient(135deg, #4A9FFF, #7B6FFF)",
                }}
              >
                RK
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[13px] font-medium text-white leading-tight">
                  Rahul
                </span>
                <span className="text-[11px] text-white/45 leading-tight">
                  Pro plan
                </span>
              </div>
              <i
                className="ti ti-chevron-down text-sm text-white/40"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* ─────────────────────────────────────────────────────────────────
          TABLET (sm–lg): Top navbar with hamburger menu
      ───────────────────────────────────────────────────────────────── */}
      <nav className="hidden sm:flex lg:hidden w-full bg-[#0B1F4E] sticky top-0 z-50 flex-col">
        <div className="h-16 flex items-center px-6 w-full">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 flex-shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #4A9FFF 0%, #7B6FFF 100%)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 2L15.5 14.5H2.5L9 2Z"
                  fill="white"
                  fillOpacity="0.9"
                />
                <circle cx="9" cy="10" r="2.5" fill="white" fillOpacity="0.5" />
              </svg>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">
              Voyara
            </span>
          </NavLink>

          {/* Right: search + bell + avatar + hamburger */}
          <div className="flex items-center gap-2 ml-auto">
            <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-lg px-3 h-9 w-40 hover:bg-white/[0.14] transition-colors duration-200">
              <i
                className="ti ti-search text-[15px] text-white/50"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                style={{ caretColor: "white" }}
                className="bg-transparent text-[13px] text-white outline-none border-none w-full cursor-text"
              />
            </div>
            {/* FIXED: added onClick */}
            <button
              onClick={() => navigate("/notifications")}
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-lg bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/70 hover:bg-white/[0.14] hover:text-white transition-colors cursor-pointer"
            >
              <TfiBell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#0B1F4E]" />
            </button>
            <div className="w-px h-7 bg-white/[0.12] mx-1" />
            <div
              className="w-[30px] h-[30px] rounded-[7px] flex items-center justify-center text-xs font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #4A9FFF, #7B6FFF)",
              }}
            >
              RK
            </div>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 cursor-pointer ml-1"
            >
              <span
                className={`block w-5 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Dropdown menu */}
        {menuOpen && (
          <div className="bg-[#0d2260] border-t border-white/10 px-6 py-3 space-y-1">
            {NAV_LINKS.map(({ label, icon, path, badge }) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-medium transition-all cursor-pointer
                  ${
                    isActive
                      ? "bg-white/[0.15] text-white"
                      : "text-white/70 hover:bg-white/[0.08] hover:text-white"
                  }`
                }
              >
                <i className={`ti ${icon} text-[18px]`} aria-hidden="true" />
                {label}
                {badge && (
                  <span className="text-[10px] font-semibold bg-[#4A9FFF] text-white px-1.5 py-0.5 rounded-full leading-none ml-auto">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        )}
      </nav>

      {/* Backdrop for tablet menu */}
      {menuOpen && (
        <div
          className="hidden sm:block lg:hidden fixed inset-0 z-40 bg-black/30 top-16"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* ─────────────────────────────────────────────────────────────────
          MOBILE (< sm): Only bottom tab bar, top navbar completely hidden
      ───────────────────────────────────────────────────────────────── */}
      {/* ── Mobile Top Bar ── */}
      <div className="sm:hidden w-full bg-[#0B1F4E] sticky top-0 z-50 h-14 flex items-center justify-between px-4">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #4A9FFF 0%, #7B6FFF 100%)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
              <path
                d="M9 2L15.5 14.5H2.5L9 2Z"
                fill="white"
                fillOpacity="0.9"
              />
              <circle cx="9" cy="10" r="2.5" fill="white" fillOpacity="0.5" />
            </svg>
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            Voyara
          </span>
        </NavLink>

        {/* Right: search + bell + avatar */}
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center text-white/70 cursor-pointer">
            <i className="ti ti-search text-[20px]" aria-hidden="true" />
          </button>
          {/* FIXED: added onClick */}
          <button
            onClick={() => navigate("/notifications")}
            aria-label="Notifications"
            className="relative w-8 h-8 rounded-lg flex items-center justify-center text-white/70 cursor-pointer"
          >
            <TfiBell size={18} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#0B1F4E]" />
          </button>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-pointer"
            style={{ background: "linear-gradient(135deg, #4A9FFF, #7B6FFF)" }}
          >
            JP
          </div>
        </div>
      </div>

      {/* ── Mobile Bottom Tab Bar ── */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 h-16">
        <div className="flex items-end justify-around h-full px-2 pb-1">
          {MOBILE_TABS.map(({ label, image, path, center }) => (
            <NavLink
              key={path}
              to={path}
              className="flex flex-col items-center justify-end gap-0.5 flex-1 cursor-pointer pb-1"
            >
              {({ isActive }) =>
                center ? (
                  <div className="flex flex-col items-center -mt-6">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
                        isActive
                          ? "bg-[#2A4DD0] shadow-blue-300"
                          : "bg-[#2A4DD0]/85"
                      }`}
                    >
                      <img
                        src={image}
                        alt={label}
                        className="w-6 h-6 object-contain brightness-0 invert"
                      />
                    </div>
                    <span
                      className={`text-[10px] font-medium mt-1 ${isActive ? "text-[#2A4DD0]" : "text-gray-400"}`}
                    >
                      {label}
                    </span>
                  </div>
                ) : (
                  <>
                    <img
                      src={image}
                      alt={label}
                      className="w-6 h-6 object-contain"
                      style={{
                        filter: isActive
                          ? "invert(27%) sepia(95%) saturate(1500%) hue-rotate(210deg)"
                          : "grayscale(100%) opacity(60%)",
                      }}
                    />
                    <span
                      className={`text-[10px] font-medium ${isActive ? "text-[#2A4DD0]" : "text-gray-400"}`}
                    >
                      {label}
                    </span>
                  </>
                )
              }
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
