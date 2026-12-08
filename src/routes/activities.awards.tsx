import { createFileRoute, Link } from "@tanstack/react-router";
import { PatternBanner } from "../components/PatternBanner";
import { Award, Trophy, Star, Sparkles, ArrowRight, Medal, Crown } from "lucide-react";

export const Route = createFileRoute("/activities/awards")({
  head: () => ({
    meta: [
      { title: "National Awards & Honors | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "Honoring outstanding contributions to science, culture, literature, public service, and youth leadership across North America.",
      },
    ],
  }),
  component: AwardsPage,
});

const awardCategories = [
  {
    icon: Trophy,
    title: "OSA Lifetime Achievement Award",
    odia: "ଜୀବନବ୍ୟାପୀ ସାଧନା ସମ୍ମାନ",
    prize: "24K Gold-Plated Konark Medallion & Citation",
    accent: "from-[#B31842] to-[#ECA445]",
    badge: "Highest Civic Honor",
    desc: "The highest civic honor conferred by OSA, recognizing exceptional career achievements and profound lifetime contributions to society and Odia culture.",
  },
  {
    icon: Crown,
    title: "Distinguished Odia Award",
    odia: "ବିଶିଷ୍ଟ ପ୍ରବାସୀ ଓଡ଼ିଆ ସମ୍ମାନ",
    prize: "Engraved Silver Trophy & National Roll",
    accent: "from-[#093060] to-[#2563EB]",
    badge: "Global Excellence",
    desc: "Conferred on diaspora achievers who have earned international renown in fields of medicine, technology, academia, public policy, or philanthropy.",
  },
  {
    icon: Medal,
    title: "OSA Kalashree Award",
    odia: "କଳାଶ୍ରୀ ସମ୍ମାନ",
    prize: "Traditional Silver Plaque & Cultural Honor",
    accent: "from-[#7E5836] to-[#D97706]",
    badge: "Performing & Fine Arts",
    desc: "Celebrates exceptional mastery, pedagogy, and lifelong preservation of classical Odissi dance, Odissi music, folk arts, or Pattachitra painting.",
  },
  {
    icon: Sparkles,
    title: "Youth Excellence & Leadership Award",
    odia: "ଯୁବ ପ୍ରତିଭା ପୁରସ୍କାର",
    prize: "Merit Scholarship Grant & Honor Medallion",
    accent: "from-[#0F766E] to-[#093060]",
    badge: "Next-Gen Leaders",
    desc: "Recognizing high school and collegiate Odia-American youth who demonstrate scholastic brilliance, community leadership, and social impact.",
  },
];

function AwardsPage() {
  return (
    <div className="bg-[#F6F1E7] text-[#141A24]">
      {/* Header Banner */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842] relative overflow-hidden">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10 relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-3xl space-y-4">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              National Recognition · Celebrating Excellence
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ରାଷ୍ଟ୍ରୀୟ ସମ୍ମାନ ଓ ପୁରସ୍କାର
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              OSA Awards &amp; Honors
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Every year at the National Convention, OSA pays tribute to luminaries whose achievements elevate our community and inspire future generations.
            </p>
          </div>

          {/* Illustrated Trophy & Laurel Medallion Showcase */}
          <div className="hidden lg:flex items-center justify-center shrink-0">
            <div className="w-52 h-52 rounded-full bg-gradient-to-br from-[#ECA445]/25 to-[#B31842]/25 border-2 border-[#ECA445]/60 flex items-center justify-center shadow-2xl">
              <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="64" cy="64" r="56" stroke="#ECA445" strokeWidth="2.5" strokeDasharray="6 4" />
                <circle cx="64" cy="64" r="44" fill="#141A24" stroke="#ECA445" strokeWidth="3" />
                <path d="M44 40H84V56C84 68 75 76 64 76C53 76 44 68 44 56V40Z" fill="#ECA445" />
                <path d="M44 44H34C34 55 39 60 44 60" stroke="#ECA445" strokeWidth="4" strokeLinecap="round" />
                <path d="M84 44H94C94 55 89 60 84 60" stroke="#ECA445" strokeWidth="4" strokeLinecap="round" />
                <rect x="60" y="76" width="8" height="12" fill="#ECA445" />
                <rect x="48" y="88" width="32" height="7" rx="2" fill="#B31842" stroke="#ECA445" strokeWidth="1.5" />
                <polygon points="64,46 66.8,52 73.2,52.8 68.5,57.2 69.7,63.5 64,60.3 58.3,63.5 59.5,57.2 54.8,52.8 61.2,52" fill="#093060" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <PatternBanner motif="chakra-red" height={18} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20 space-y-16">
        <div>
          <div className="border-b border-[#D1C5B4] pb-4 mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#141A24]">
              Annual Award Categories &amp; Prizes
            </h2>
            <p className="text-sm text-[#6D737A] mt-1">
              Nominations are reviewed by an independent jury appointed by the Board of Governors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {awardCategories.map((a) => (
              <div
                key={a.title}
                className="bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-[#ECA445] transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Top Prize Banner */}
                <div className={`bg-gradient-to-r ${a.accent} px-6 py-4 flex items-center justify-between text-white`}>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white shrink-0">
                      <a.icon size={24} />
                    </div>
                    <div>
                      <span className="text-[10px] font-display font-black uppercase tracking-widest text-[#ECA445] block">
                        {a.badge}
                      </span>
                      <span className="font-odia text-sm font-semibold text-white">
                        {a.odia}
                      </span>
                    </div>
                  </div>
                  <Star size={20} className="text-[#ECA445] fill-[#ECA445]" />
                </div>

                {/* Body */}
                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-[#141A24] group-hover:text-[#B31842] transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#141A24]/85 leading-relaxed font-sans">
                      {a.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D1C5B4]/50 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#6D737A]">
                      Honor &amp; Prize:
                    </span>
                    <span className="px-3 py-1 rounded-md bg-[#F6F1E7] border border-[#ECA445]/60 text-[#093060] font-display text-xs font-bold">
                      {a.prize}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nomination CTA Block */}
        <div className="bg-[#B31842] text-white p-8 md:p-12 rounded-2xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <h3 className="font-display text-3xl font-black uppercase text-white">
              Nominate a Worthy Achiever for 2026
            </h3>
            <p className="text-xs sm:text-sm text-white/90 max-w-xl font-sans leading-relaxed">
              Permanent OSA members in good standing are eligible to submit candidate portfolios. Nominations for the 57th Annual Convention in Minneapolis are now open!
            </p>
          </div>
          <Link to="/about/forms" className="btn-gold text-xs whitespace-nowrap">
            Download Nomination Guidelines <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
