import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Flame,
  User,
  GitBranch,
  Library,
  Music2,
  Info,
  PhoneCall,
  Check,
} from "lucide-react";
import yagyaFireImg from "../../assets/images/library/cards/card-yagya-fire.jpg";
import templeGhatImg from "../../assets/images/library/banners/banner-temple-ghat.jpg";

const RECENTLY_ADDED = [
  {
    id: "navagraha-shanti",
    title: "नवग्रह शांति सूक्त",
    titleEn: "Navagraha Shanti Sukta",
    meta: "Rigveda · Mandala 1",
    type: "Sukta",
    image: yagyaFireImg,
    path: "/library/sukti",
  },
  {
    id: "shri-suktam",
    title: "श्री सूक्तम्",
    titleEn: "Sri Suktam",
    meta: "Rigveda · Mandala 10",
    type: "Sukta",
    image: templeGhatImg,
    path: "/library/sukti",
  },
];

const QUICK_LINKS = [
  { label: "Four Vedas", path: "/library/veda", Icon: BookOpen },
  { label: "Vedic Literature", path: "/library/knowledge", Icon: Library },
  { label: "Mantras", path: "/library/mantra", Icon: Flame },
  { label: "Audio Library", path: "/library/mantra-stotra/all", Icon: Music2 },
  { label: "Rishis", path: "/scholars", Icon: User },
  { label: "About Veda", path: "/about", Icon: Info },
  { label: "Vedic Branches", path: "/library/veda", Icon: GitBranch },
  { label: "Contact Us", path: "/contact", Icon: PhoneCall },
];

export default function BottomFeatureGrid() {
  const [showSubscribeInput, setShowSubscribeInput] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setShowSubscribeInput(false);
    }, 2000);
  };

  return (
    <section className="mt-6 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[38fr_30fr_32fr] gap-4 items-stretch">
        {/* LEFT (38%): Recently Added */}
        <div className="rounded-[10px] border border-[#F1DDBB] bg-[#FFF9EF] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-serif text-[18px] font-bold text-[#7E0F15]">
              Recently Added
            </h3>
            <Link
              to="/library/sukti"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#6B5A48] hover:text-[#7E0F15] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="divide-y divide-[#F1DDBB] flex-1 flex flex-col justify-center">
            {RECENTLY_ADDED.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="group flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1 hover:bg-[#FFF6E0]/70 -mx-2 px-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-[88px] sm:w-[110px] h-[48px] rounded-[6px] object-cover border border-[#F1DDBB] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-devanagari text-[15px] font-bold text-[#3A2A1E] group-hover:text-[#7E0F15] truncate">
                      {item.title}
                    </p>
                    <p className="text-[12.5px] text-[#6B5A48] truncate">
                      {`${item.titleEn} · `}
                      {item.meta}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#FFF6E0] border border-[#F1DDBB] text-[#7E0F15] shrink-0">
                  {item.type}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* CENTER (30%): Join Veda Library */}
        <div className="relative rounded-[10px] border border-[#D9A441]/70 bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] p-5 shadow-[0_2px_8px_rgba(120,60,10,0.08)] overflow-hidden flex flex-col items-center justify-center text-center">
          {/* Bottom-left Lotus Watermark */}
          <svg
            viewBox="0 0 100 70"
            className="pointer-events-none select-none absolute -left-3 -bottom-2 w-20 h-auto text-[#D9A441] opacity-30"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M50 10c-8 14-12 26-10 38 6-6 10-16 10-38zm-18 14c-10 8-16 20-16 32 10-4 18-14 16-32zm36 0c10 8 16 20 16 32-10-4-18-14-16-32zM8 46c10 4 22 10 30 18-14 0-26-8-30-18zm84 0c-10 4-22 10-30 18 14 0 26-8 30-18z" />
          </svg>
          {/* Bottom-right Lotus Watermark */}
          <svg
            viewBox="0 0 100 70"
            className="pointer-events-none select-none absolute -right-3 -bottom-2 w-20 h-auto text-[#D9A441] opacity-30"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M50 10c-8 14-12 26-10 38 6-6 10-16 10-38zm-18 14c-10 8-16 20-16 32 10-4 18-14 16-32zm36 0c10 8 16 20 16 32-10-4-18-14-16-32zM8 46c10 4 22 10 30 18-14 0-26-8-30-18zm84 0c-10 4-22 10-30 18 14 0 26-8 30-18z" />
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <BookOpen className="w-7 h-7 text-[#7E0F15] stroke-[1.8]" />

            <h3 className="font-serif text-[20px] font-bold text-[#7E0F15] mt-1.5 leading-snug">
              Join Veda Library
            </h3>

            <p className="text-[13px] text-[#3A2A1E] max-w-[250px] mt-1 leading-snug">
              Get access to rare Vedic knowledge, mantras and insights.
            </p>

            {subscribed ? (
              <div className="mt-3.5 inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-emerald-800 text-white text-xs font-semibold">
                <Check className="w-3.5 h-3.5" />
                <span>Subscribed!</span>
              </div>
            ) : showSubscribeInput ? (
              <form
                onSubmit={handleSubscribe}
                className="mt-3 flex items-center gap-1.5 bg-white rounded-full p-1 pl-3 border border-[#D9A441] shadow-xs w-full max-w-[250px]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="flex-1 min-w-0 bg-transparent text-xs text-[#3A2A1E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubscribeInput(true)}
                className="mt-3.5 inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs sm:text-[13px] font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <span>Subscribe Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT (32%): Quick Links */}
        <div className="rounded-[10px] border border-[#F1DDBB] bg-[#FFF9EF] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] flex flex-col justify-between">
          <h3 className="font-serif text-[18px] font-bold text-[#7E0F15] mb-3">
            Quick Links
          </h3>

          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 flex-1 items-center">
            {QUICK_LINKS.map(({ label, path, Icon }) => (
              <Link
                key={label}
                to={path}
                className="group flex items-center gap-2 py-1 text-[13px] font-medium text-[#3A2A1E] hover:text-[#7E0F15] transition-colors"
              >
                <span className="w-7 h-7 rounded-md bg-[#FFF6E0] border border-[#F1DDBB] flex items-center justify-center text-[#7E0F15] group-hover:bg-[#7E0F15] group-hover:text-white transition-colors shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
