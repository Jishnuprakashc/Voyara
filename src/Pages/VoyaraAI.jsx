import { useState, useRef, useEffect } from "react";
import { IoArrowBackSharp } from "react-icons/io5";
import { IoSend } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const QUICK_PROMPTS = [
  { label: "Best ramen", emoji: "🍜" },
  { label: "Packing", emoji: "🎒" },
  { label: "Airport", emoji: "✈️" },
  { label: "Budget", emoji: "💰" },
  { label: "Train tips", emoji: "🚆" },
  { label: "Temples", emoji: "⛩️" },
];
function BotAvatar({ size = 32 }) {
  return (
    <div
      className="rounded-xl flex items-center justify-center flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)",
        fontSize: size * 0.45,
      }}
    >
      🤖
    </div>
  );
}

export default function VoyaraAI() {
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const INITIAL_MESSAGE = {
    id: 1,
    role: "assistant",
    text: "👋 Hi Rahu! I'm Voyara AI — your personal Tokyo travel companion, powered by Claude.\n\nI know your full 14-day itinerary, hotels, budget, visa status and more. Ask me **anything** — best ramen spots, temple etiquette, train routes, packing advice... JP✨",
  };

  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: trimmed }]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "assistant", text: getMockReply(trimmed) },
      ]);
    }, 1400);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    /* Outer shell: full screen on mobile, centered card on tablet/desktop */
    <div className="min-h-screen bg-[#D8E0F0] flex items-center justify-center p-0 sm:p-4 md:p-8">
      <div
        className="
          flex flex-col bg-[#EEF2FB]
          w-full h-screen
          sm:h-[90vh] sm:max-w-lg sm:rounded-3xl sm:shadow-2xl sm:overflow-hidden
          md:max-w-xl
        "
      >
        {/* ── Header ── */}
        <div className="bg-white border-b border-gray-100 px-4 sm:px-5 py-3 flex items-center gap-3 flex-shrink-0">
          {/* Back button */}
          <button
            onClick={() => navigate("/")}
            aria-label="Go back"
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer flex-shrink-0"
          >
            <IoArrowBackSharp size={18} className="text-gray-600" />
          </button>

          {/* Centered bot info */}
          <div className="flex-1 flex items-center justify-center gap-2.5 min-w-0">
            <div className="relative flex-shrink-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[18px]"
                style={{ background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)" }}
              >
                🤖
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
            </div>
            <div className="text-center">
              <p className="text-[15px] font-bold text-gray-900 leading-tight">Voyara AI</p>
              <p className="text-[11px] font-semibold" style={{ color: "#2A4DD0" }}>
                • Online · Claude Sonnet Powered
              </p>
            </div>
          </div>

          {/* Clear button */}
          <button
            onClick={() => setMessages([INITIAL_MESSAGE])}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 transition-colors cursor-pointer flex-shrink-0"
            aria-label="Clear chat"
          >
            <i className="ti ti-trash text-[16px] text-gray-400" />
          </button>
        </div>

        {/* ── Messages ── */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {msg.role === "assistant" && <BotAvatar size={32} />}
              <div
                className={`
                  max-w-[80%] sm:max-w-[75%] px-4 py-3 rounded-2xl
                  text-[14px] sm:text-[14.5px] leading-relaxed shadow-sm
                  ${msg.role === "user"
                    ? "text-white rounded-tr-sm"
                    : "bg-white text-gray-800 rounded-tl-sm border border-gray-100"
                  }
                `}
                style={
                  msg.role === "user"
                    ? { background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)" }
                    : {}
                }
              >
                <FormattedMessage text={msg.text} />
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2.5 items-end">
              <BotAvatar size={32} />
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* ── Quick Prompt Chips ── */}
        <div className="flex-shrink-0 px-4 sm:px-5 pb-2 pt-1">
          {/* Mobile: horizontal scroll. Tablet/desktop: centered wrap */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center sm:overflow-visible">
            {QUICK_PROMPTS.map(({ label, emoji }) => (
              <button
                key={label}
                onClick={() => sendMessage(label)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap cursor-pointer flex-shrink-0 border border-gray-200 bg-white text-gray-700 hover:border-[#2A4DD0]/50 hover:text-[#2A4DD0] transition-all shadow-sm"
              >
                <span>{emoji}</span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Input Bar ── */}
        <div className="flex-shrink-0 px-4 sm:px-5 pb-24 sm:pb-5 pt-2">
          <div className="flex items-center gap-2 bg-white rounded-full border border-gray-200 shadow-sm px-4 py-2.5 focus-within:border-[#2A4DD0]/50 focus-within:ring-2 focus-within:ring-[#2A4DD0]/10 transition-all">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about Tokyo..."
              className="flex-1 bg-transparent text-[14px] text-gray-800 outline-none placeholder:text-gray-400 min-w-0"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all cursor-pointer disabled:opacity-40 active:scale-95"
              style={{ background: "linear-gradient(135deg, #2A4DD0 0%, #4A9FFF 100%)" }}
              aria-label="Send"
            >
              <IoSend size={15} className="text-white translate-x-[1px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormattedMessage({ text }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, li) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <span key={li}>
            {parts.map((part, pi) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={pi}>{part.slice(2, -2)}</strong>
              ) : (
                <span key={pi}>{part}</span>
              )
            )}
            {li < lines.length - 1 && <br />}
          </span>
        );
      })}
    </>
  );
}

function getMockReply(input) {
  const q = input.toLowerCase();
  if (q.includes("ramen"))
    return "🍜 **Top ramen spots for your trip:**\n\n• **Ichiran Shinjuku** — Solo booths, best tonkotsu. ¥980\n• **Fuunji Shinjuku** — Legendary tsukemen, queue early!\n• **Afuri Harajuku** — Lighter yuzu shio broth, ¥1,200\n\nPro tip: Go before 11am or after 2pm to avoid queues!";
  if (q.includes("pack"))
    return "🎒 **Key packing tips for Tokyo:**\n\n• Slip-on shoes — many temples require removal\n• Portable charger — you'll walk 15,000+ steps/day\n• IC card holder for Suica (train card)\n• Small bag for purchases (shops don't give bags)\n\nAugust is hot & humid — light breathable clothes only!";
  if (q.includes("airport"))
    return "✈️ **Narita Airport → Tokyo:**\n\n• **Narita Express (N'EX)** — ¥3,070, 90 mins to Shinjuku ✅ Best option\n• **Limousine Bus** — ¥3,200, direct to major hotels\n• **Keisei Skyliner** — ¥2,570, 41 mins to Ueno\n\nBuy IC card (Suica) at the airport — works for all trains!";
  if (q.includes("budget"))
    return "💰 **Your 14-day Tokyo budget estimate:**\n\n• **Accommodation:** $98/night × 14 = $1,372\n• **Food:** ~¥3,000/day × 14 = ¥42,000 (~$280)\n• **Transport:** Suica ¥10,000 for 14 days\n• **Activities:** ¥25,000–40,000\n\n**Total: ~$2,000–$2,200** 🎯";
  if (q.includes("train"))
    return "🚆 **Tokyo train tips:**\n\n• Get a **Suica card** — tap on/off every train & bus\n• IC card also works at convenience stores & vending machines\n• **Google Maps** gives perfect Tokyo transit directions\n• Avoid rush hour: 8–9am and 6–8pm on weekdays\n• Trains are always on time — arrive 2 mins early!";
  if (q.includes("temple"))
    return "⛩️ **Temple etiquette for Senso-ji:**\n\n• Bow slightly at the main gate (Kaminarimon)\n• Wash hands at the water pavilion before entering\n• Toss a coin, bow twice, clap twice, bow once\n• Photography is fine outside — check inside signs\n• Remove hats when entering the main hall\n\nBest time: **6–8am** before crowds arrive. It's free!";
  return "Great question! I'm your Tokyo AI guide. Ask me about ramen spots, train routes, packing, budget, temples, or anything about your 14-day trip! 🗾";
}
