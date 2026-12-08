import { createFileRoute, Link } from "@tanstack/react-router";
import { PatternBanner } from "../components/PatternBanner";
import { chaptersData } from "../data/chaptersData";
import { MapPin, Mail, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/chapters/")({
  head: () => ({
    meta: [
      { title: "Regional Chapters Across North America | OSA" },
      {
        name: "description",
        content:
          "Find your local Odia community chapter across the United States and Canada: local festivals, Kumar Purnima, Utkal Dibasa, and networking.",
      },
    ],
  }),
  component: ChaptersPage,
});

function ChaptersPage() {
  return (
    <div className="bg-[#F6F1E7] text-[#141A24]">
      {/* Header Banner */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="max-w-4xl space-y-4">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              Local Community Network
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ଆମେରିକା ଓ କାନାଡ଼ାର ଆଞ୍ଚଳିକ ଶାଖା
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              Regional Chapters
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              15+ vibrant regional chapters bringing Odia families together throughout the year for Utkal Dibasa, Raja Parba, Kumar Purnima, drama festivals, and picnics.
            </p>
          </div>
        </div>
      </section>

      <PatternBanner motif="chakra-blue" height={18} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20">
        <div className="border-b border-[#D1C5B4] pb-4 mb-10 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#141A24]">
              Active Chapters Directory
            </h2>
            <p className="text-sm text-[#6D737A] mt-1">
              Select any chapter to explore its regional landmark, leadership, events, and community activities.
            </p>
          </div>
          <Link to="/register" className="btn-primary text-xs">
            Join Your Regional Chapter <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {chaptersData.map((c) => (
            <div
              key={c.slug}
              className="bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#093060] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Famous Landmark Thumbnail + Chapter Logo Badge */}
                <Link
                  to="/chapters/$slug"
                  params={{ slug: c.slug }}
                  className="relative block aspect-[16/9] overflow-hidden bg-[#093060]"
                >
                  <img
                    src={c.landmarkImage}
                    alt={c.landmarkName}
                    onError={(e) => {
                      e.currentTarget.src = "/assets/images/diaspora_fellowship.jpg";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141A24]/90 via-[#141A24]/30 to-transparent" />

                  {/* Chapter Logo Crest */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.accentGradient} border-2 border-[#ECA445] text-white font-display text-xs font-black flex items-center justify-center shadow-lg`}
                    >
                      {c.shortCode}
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-white/95 text-[#B31842] font-display text-[10px] font-black uppercase shadow">
                      {c.state}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[10px] font-display uppercase tracking-wider text-[#ECA445] font-bold flex items-center gap-1">
                      <MapPin size={11} /> {c.landmarkName}
                    </p>
                    <h3 className="font-display text-lg font-black uppercase text-white leading-tight mt-0.5">
                      {c.name}
                    </h3>
                  </div>
                </Link>

                <div className="p-6 space-y-2">
                  <p className="text-xs text-[#6D737A] font-sans">{c.region}</p>
                  <a
                    href={`mailto:${c.contact}`}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#093060] hover:underline"
                  >
                    <Mail size={12} className="text-[#B31842]" /> {c.contact}
                  </a>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  to="/chapters/$slug"
                  params={{ slug: c.slug }}
                  className="btn-outline-blue w-full text-xs justify-center"
                >
                  Open Chapter Page <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
