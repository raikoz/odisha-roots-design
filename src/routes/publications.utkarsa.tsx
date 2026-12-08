import { createFileRoute } from "@tanstack/react-router";
import { PatternBanner } from "../components/PatternBanner";
import { Newspaper, Download, Mail } from "lucide-react";

export const Route = createFileRoute("/publications/utkarsa")({
  head: () => ({
    meta: [
      { title: "Utkarsa - Quarterly Newsletter | OSA" },
      {
        name: "description",
        content:
          "Official quarterly newsletter of The Odisha Society of the Americas, sharing chapter news, youth achievements, and community updates.",
      },
    ],
  }),
  component: UtkarsaPage,
});

const issues = [
  {
    issue: "Winter 2026 Edition",
    volume: "Vol. 38, No. 1",
    date: "January 2026",
    lead: "Countdown to Minneapolis: Milana Taranga Convention Preparations Underway.",
    gradient: "from-[#093060] via-[#1D4ED8] to-[#0F766E]",
  },
  {
    issue: "Fall 2025 Edition",
    volume: "Vol. 37, No. 4",
    date: "October 2025",
    lead: "Kumar Purnima Celebrations Across 15 North American Chapters.",
    gradient: "from-[#B31842] via-[#9D174D] to-[#D97706]",
  },
  {
    issue: "Summer 2025 Edition",
    volume: "Vol. 37, No. 3",
    date: "July 2025",
    lead: "Dallas 56th Convention Highlights & National Award Winners Announced.",
    gradient: "from-[#7E5836] via-[#B45309] to-[#B31842]",
  },
  {
    issue: "Spring 2025 Edition",
    volume: "Vol. 37, No. 2",
    date: "April 2025",
    lead: "Utkal Dibasa Conclaves and New Executive Committee Takes Charge.",
    gradient: "from-[#141A24] via-[#093060] to-[#B31842]",
  },
];

function UtkarsaPage() {
  return (
    <div className="bg-[#F6F1E7] text-[#141A24]">
      {/* Header Banner */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="max-w-4xl space-y-4">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              Quarterly Community Bulletin
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ଉତ୍କର୍ଷ - ତ୍ରୈମାସିକ ବୁଲେଟିନ୍
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              Utkarsa Newsletter
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Delivering timely community stories, youth spotlight profiles, chapter celebrations, and executive announcements straight to member homes.
            </p>
          </div>
        </div>
      </section>

      <PatternBanner motif="pacheri-stone" height={18} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20">
        <div className="border-b border-[#D1C5B4] pb-4 mb-10 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#141A24]">
              Recent Newsletter Editions
            </h2>
            <p className="text-sm text-[#6D737A] mt-1">
              Free digital download for all community members.
            </p>
          </div>
          <a href="mailto:utkarsa@odishasociety.org" className="btn-primary text-xs">
            Submit Chapter News <Mail size={14} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {issues.map((iss) => (
            <article
              key={iss.issue}
              className="bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-[#093060] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Creative Gradient Thumbnail with White Thick Body Text */}
                <div
                  className={`relative aspect-[16/10] bg-gradient-to-br ${iss.gradient} p-5 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 blur-lg pointer-events-none" />
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-display">
                    <span className="px-2.5 py-0.5 rounded bg-white/20 backdrop-blur-sm text-white font-black uppercase border border-white/25">
                      {iss.volume}
                    </span>
                    <Newspaper size={16} className="text-[#ECA445]" />
                  </div>

                  <div className="relative z-10 space-y-1">
                    <p className="text-[11px] font-display font-bold uppercase tracking-wider text-[#ECA445]">
                      {iss.date}
                    </p>
                    <h3 className="font-display text-xl font-black uppercase text-white leading-tight">
                      {iss.issue}
                    </h3>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs sm:text-sm text-[#141A24]/90 font-semibold leading-relaxed font-sans">
                    {iss.lead}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#D1C5B4]/40 flex justify-between items-center text-xs font-display uppercase font-bold text-[#093060]">
                <span>PDF Magazine</span>
                <a
                  href="https://www.odishasociety.org/publications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1 text-[#B31842]"
                >
                  Download <Download size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
