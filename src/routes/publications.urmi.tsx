import { createFileRoute, Link } from "@tanstack/react-router";
import { PatternBanner } from "../components/PatternBanner";
import { BookOpen, Download, Send, Sparkles } from "lucide-react";

export const Route = createFileRoute("/publications/urmi")({
  head: () => ({
    meta: [
      { title: "Urmi - Annual Souvenir | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "The flagship literary souvenir of OSA published annually since 1969, featuring Odia poetry, diaspora essays, and cultural archives.",
      },
    ],
  }),
  component: UrmiPage,
});

const recentEditions = [
  {
    year: 2025,
    title: "Urmi 2025: Dallas Conclave Edition",
    theme: "Ananya Odisha",
    editor: "Dr. Bijayalaxmi Mohanty",
    summary: "Celebrating the timeless spirit of Odisha's temple architecture, contemporary diaspora stories, and youth reflections.",
    gradient: "from-[#B31842] via-[#881337] to-[#D97706]",
  },
  {
    year: 2024,
    title: "Urmi 2024: Charlotte Conclave Edition",
    theme: "Tarangini",
    editor: "Prasant Rath",
    summary: "Ripples of heritage across generations — featuring Odia poetry, classical music retrospectives, and community chronicles.",
    gradient: "from-[#093060] via-[#1E3A8A] to-[#0D9488]",
  },
  {
    year: 2023,
    title: "Urmi 2023: Atlantic City Edition",
    theme: "Parampara O Pragati",
    editor: "Dr. Sanatan Swain",
    summary: "Bridging ancestral traditions with scientific, literary, and entrepreneurial progress across North America.",
    gradient: "from-[#7E5836] via-[#92400E] to-[#B31842]",
  },
  {
    year: 2022,
    title: "Urmi 2022: Chicago Conclave Edition",
    theme: "Pravasi Chetana",
    editor: "Sunanda Mishra",
    summary: "Voices of resilience, diaspora identity, and cultural continuity documented by authors from 15+ OSA chapters.",
    gradient: "from-[#141A24] via-[#093060] to-[#B31842]",
  },
  {
    year: 2019,
    title: "Urmi 2019: Golden Jubilee Volume",
    theme: "Fifty Years of OSA",
    editor: "Special Editorial Council",
    summary: "Landmark commemorative anthology chronicling 50 years of OSA conventions, founders' memoirs, and archival photographs.",
    gradient: "from-[#991B1B] via-[#B31842] to-[#ECA445]",
  },
];

function UrmiPage() {
  return (
    <div className="bg-[#F6F1E7] text-[#141A24]">
      {/* Header Banner */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="max-w-4xl space-y-4">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              Flagship Annual Cultural Souvenir
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ଉର୍ମି - ବାର୍ଷିକ ସାହିତ୍ୟ ସ୍ମରଣିକା
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              Urmi Souvenir
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Published without interruption since 1969, Urmi is the cherished literary anthology documenting the thoughts, creative prose, and history of the Odia diaspora.
            </p>
          </div>
        </div>
      </section>

      <PatternBanner motif="ikat-red-black" height={18} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20">
        <div className="grid lg:grid-cols-[2fr_1fr] gap-12 items-start">
          <div className="space-y-12">
            <div>
              <div className="border-b border-[#D1C5B4] pb-4 mb-8">
                <h2 className="font-display text-3xl font-bold uppercase text-[#141A24]">
                  Recent Urmi Volumes
                </h2>
                <p className="text-sm text-[#6D737A] mt-1">
                  Deluxe editions distributed to all Permanent Life Members.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {recentEditions.map((e) => (
                  <article
                    key={e.year}
                    className="bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-[#B31842] transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Creative Gradient Thumbnail with White Thick Typography */}
                      <div
                        className={`relative aspect-[16/10] bg-gradient-to-br ${e.gradient} p-6 flex flex-col justify-between overflow-hidden`}
                      >
                        <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
                        <div className="absolute -left-6 -bottom-10 w-32 h-32 rounded-full bg-black/15 pointer-events-none" />

                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-md bg-white/20 backdrop-blur-sm text-white font-display text-xs font-black uppercase tracking-wider border border-white/30">
                            Urmi {e.year}
                          </span>
                          <Sparkles size={18} className="text-[#ECA445]" />
                        </div>

                        <div className="relative z-10 space-y-1.5">
                          <p className="font-display text-[11px] font-bold uppercase tracking-widest text-[#ECA445]">
                            Theme: {e.theme}
                          </p>
                          <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white leading-tight">
                            {e.title}
                          </h3>
                          <p className="font-sans text-xs font-semibold text-white/95 line-clamp-2 leading-relaxed">
                            {e.summary}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 space-y-2">
                        <p className="text-xs font-display font-bold uppercase tracking-wider text-[#6D737A]">
                          Chief Editor: <span className="text-[#141A24]">{e.editor}</span>
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2">
                      <a
                        href="https://www.odishasociety.org/souvenirs/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-blue w-full text-xs justify-center"
                      >
                        Digital Archive <Download size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Submission Guidelines */}
            <div className="bg-white border border-[#D1C5B4] rounded-2xl p-8 space-y-4 shadow-sm">
              <h3 className="font-display text-2xl font-bold uppercase text-[#B31842]">
                Call for Submissions: Urmi 2026 (Minneapolis)
              </h3>
              <p className="text-sm text-[#141A24]/85 leading-relaxed font-sans">
                The Urmi 2026 Editorial Board invites original essays, short stories, poems, book reviews, and research papers from OSA members in both Odia and English.
              </p>
              <ul className="space-y-2 text-xs text-[#141A24]/90 list-disc list-inside">
                <li>Odia manuscripts should be typed in Unicode format (Akruti / Noto Sans Oriya).</li>
                <li>Youth section accepts creative writing from children under 18 years old.</li>
                <li>Articles should not exceed 2,500 words; poetry max 40 lines.</li>
              </ul>
              <div className="pt-2">
                <a
                  href="mailto:urmi2026@odishasociety.org"
                  className="btn-primary text-xs"
                >
                  Submit Article via Email <Send size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#B31842] text-white p-7 rounded-2xl shadow-md space-y-3">
              <BookOpen size={28} className="text-[#ECA445]" />
              <h4 className="font-display text-lg font-bold uppercase">Preserving Our Mother Tongue</h4>
              <p className="text-xs text-white/95 leading-relaxed font-sans font-medium">
                Urmi serves as the preeminent living archive of Odia literature composed outside India, documenting the evolution of diaspora identity over five decades.
              </p>
            </div>

            <div className="bg-white border border-[#D1C5B4] rounded-2xl p-6 space-y-3 shadow-sm">
              <h4 className="font-display text-sm font-bold uppercase text-[#093060] border-b border-[#D1C5B4]/60 pb-2">
                Also Explore
              </h4>
              <Link to="/publications/utkarsa" className="block text-xs font-display uppercase font-bold text-[#B31842] hover:underline">
                Utkarsa - Quarterly Newsletter ↗
              </Link>
              <Link to="/gallery" className="block text-xs font-display uppercase font-bold text-[#B31842] hover:underline">
                Convention Photo Archives ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
