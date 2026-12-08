import { createFileRoute, Link } from "@tanstack/react-router";
import { PatternBanner } from "../components/PatternBanner";
import { Flower2, Heart, Calendar, MapPin, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/obituary")({
  head: () => ({
    meta: [
      { title: "In Memoriam & Obituary | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "Paying heartfelt tribute to beloved OSA founders, elders, and community members who enriched the Odia diaspora.",
      },
    ],
  }),
  component: ObituaryPage,
});

interface MemorialEntry {
  name: string;
  years: string;
  chapter: string;
  role: string;
  tribute: string;
  initials: string;
}

const memorials: MemorialEntry[] = [
  {
    name: "Dr. Bhabagrahi Misra",
    years: "1934 – 2022",
    chapter: "Founding Era · Midwest",
    role: "Founding President (1969–1971)",
    tribute: "Scholar, folklorist, and visionary who helped unite the very first Odia families in North America and laid the constitutional foundation of OSA.",
    initials: "BM",
  },
  {
    name: "Prof. Prafulla Kumar Dash",
    years: "1941 – 2024",
    chapter: "New England Chapter",
    role: "Senior Educator & Cultural Patron",
    tribute: "Beloved mentor to generations of Odia students in Boston and tireless champion of Odia literature and Urmi literary archives.",
    initials: "PD",
  },
  {
    name: "Smt. Soudamini Pattnaik",
    years: "1946 – 2025",
    chapter: "Mid-Atlantic Chapter",
    role: "Classical Arts & Youth Mentor",
    tribute: "Nurtured classical Odissi music and community fellowship across Washington DC and Maryland for more than three decades.",
    initials: "SP",
  },
  {
    name: "Dr. Niranjan Mohapatra",
    years: "1944 – 2025",
    chapter: "Ohio Chapter",
    role: "Humanitarian & Medical Relief Coordinator",
    tribute: "Dedicated physician who spearheaded cyclone relief and rural healthcare missions in coastal Odisha through OSA charitable initiatives.",
    initials: "NM",
  },
  {
    name: "Sri Rabindra Nath Tripathy",
    years: "1939 – 2024",
    chapter: "California Chapter",
    role: "Community Elder & Temple Arts Patron",
    tribute: "Remembered for his warmth, humility, and lifelong devotion to organizing Rath Yatra and Jagannath cultural gatherings on the West Coast.",
    initials: "RT",
  },
  {
    name: "Smt. Manorama Devi",
    years: "1948 – 2025",
    chapter: "Canada Chapter",
    role: "Founding Member · Toronto",
    tribute: "A pillar of kindness in the Greater Toronto Odia community whose hospitality welcomed hundreds of newcomer families.",
    initials: "MD",
  },
];

// Deterministic petal positions so SSR & client hydration match cleanly
const petals = [
  { left: "6%", delay: "0s", duration: "13s", size: 22, color: "#ECA445" },
  { left: "14%", delay: "3s", duration: "16s", size: 18, color: "#E9C8C2" },
  { left: "23%", delay: "1.5s", duration: "14s", size: 24, color: "#ECA445" },
  { left: "34%", delay: "5s", duration: "17s", size: 20, color: "#B31842" },
  { left: "45%", delay: "2s", duration: "15s", size: 22, color: "#ECA445" },
  { left: "56%", delay: "6.5s", duration: "13.5s", size: 19, color: "#E9C8C2" },
  { left: "67%", delay: "1s", duration: "16.5s", size: 24, color: "#ECA445" },
  { left: "77%", delay: "4s", duration: "14.5s", size: 20, color: "#B31842" },
  { left: "86%", delay: "2.5s", duration: "15.5s", size: 22, color: "#ECA445" },
  { left: "93%", delay: "7s", duration: "14s", size: 18, color: "#E9C8C2" },
];

function ObituaryPage() {
  return (
    <div className="bg-[#F6F1E7] text-[#141A24] relative overflow-hidden min-h-screen">
      {/* Gentle Falling Flowers Background Layer */}
      <div
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
        aria-hidden="true"
      >
        {petals.map((p, idx) => (
          <div
            key={idx}
            className="absolute -top-10 animate-petal-fall opacity-60"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          >
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 3C18.5 7.5 21 10.5 21 14C21 17 18.8 19.5 16 19.5C13.2 19.5 11 17 11 14C11 10.5 13.5 7.5 16 3Z"
                fill={p.color}
                fillOpacity="0.72"
              />
              <path
                d="M28 16C23.5 18.5 20.5 21 17 21C14 21 11.5 18.8 11.5 16C11.5 13.2 14 11 17 11C20.5 11 23.5 13.5 28 16Z"
                fill={p.color}
                fillOpacity="0.58"
              />
              <path
                d="M16 29C13.5 24.5 11 21.5 11 18C11 15 13.2 12.5 16 12.5C18.8 12.5 21 15 21 18C21 21.5 18.5 24.5 16 29Z"
                fill={p.color}
                fillOpacity="0.72"
              />
              <path
                d="M4 16C8.5 13.5 11.5 11 15 11C18 11 20.5 13.2 20.5 16C20.5 18.8 18 21 15 21C11.5 21 8.5 18.5 4 16Z"
                fill={p.color}
                fillOpacity="0.58"
              />
              <circle cx="16" cy="16" r="2.6" fill="#7E5836" fillOpacity="0.75" />
            </svg>
          </div>
        ))}
      </div>

      {/* Header Banner */}
      <section className="bg-[#141A24] text-white py-16 md:py-24 border-b-4 border-[#ECA445] relative z-20">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="max-w-4xl space-y-4">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              <Flower2 size={14} /> Shraddhanjali · In Loving Memory
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ଶ୍ରଦ୍ଧାଞ୍ଜଳି ଓ ସ୍ମୃତିଚାରଣ
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              In Memoriam
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Honoring the cherished lives, selfless service, and enduring legacy of departed OSA elders, founders, and community pillars.
            </p>
          </div>
        </div>
      </section>

      <PatternBanner motif="pacheri-stone" height={18} />

      {/* Memorial Cards */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20 relative z-20 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D1C5B4] pb-5">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#141A24]">
              Eternal Remembrances
            </h2>
            <p className="text-sm text-[#6D737A] mt-1">
              With floral tributes and gratitude for their contributions to the Odia diaspora.
            </p>
          </div>
          <a
            href="mailto:secretary@odishasociety.org?subject=In%20Memoriam%20Tribute%20Submission"
            className="btn-outline text-xs"
          >
            <Heart size={14} className="text-[#B31842]" /> Submit a Remembrance
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {memorials.map((m) => (
            <article
              key={m.name}
              className="bg-white/95 backdrop-blur-sm border border-[#D1C5B4] rounded-2xl p-7 shadow-md hover:border-[#ECA445] hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden"
            >
              {/* Subtle floral corner accent */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#ECA445]/10 pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#093060] to-[#141A24] border-2 border-[#ECA445] text-[#ECA445] font-display text-xl font-black flex items-center justify-center shrink-0 shadow">
                    {m.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-black uppercase text-[#141A24] leading-tight">
                      {m.name}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#B31842] flex items-center gap-1 mt-1">
                      <Calendar size={12} /> {m.years}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-[#093060]">
                    {m.role}
                  </p>
                  <p className="text-xs text-[#6D737A] flex items-center gap-1.5">
                    <MapPin size={12} className="text-[#ECA445]" /> {m.chapter}
                  </p>
                </div>

                <p className="text-sm text-[#141A24]/85 leading-relaxed font-sans italic border-l-2 border-[#ECA445] pl-3.5 py-0.5">
                  "{m.tribute}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#D1C5B4]/50 flex items-center justify-between text-[11px] font-display uppercase tracking-wider text-[#7E5836] font-bold">
                <span className="flex items-center gap-1.5">
                  <Flower2 size={13} className="text-[#ECA445]" /> Om Shanti
                </span>
                <span>Forever Remembered</span>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-4">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase text-[#B31842] hover:underline">
            <ArrowLeft size={14} /> Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
