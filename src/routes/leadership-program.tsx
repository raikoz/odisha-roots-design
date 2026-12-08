import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { PatternBanner } from "../components/PatternBanner";
import { Award, MapPin, Calendar } from "lucide-react";

export const Route = createFileRoute("/leadership-program")({
  head: () => ({
    meta: [
      { title: "Past Leadership (1969-Present) | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "Honoring the visionary founders, past presidents, and executive officers who shaped OSA over 57+ years.",
      },
    ],
  }),
  component: PastLeadershipPage,
});

const pastPresidents = [
  { term: "2023-2025", name: "Sushant Satpathy", location: "Washington DC", convention: "Dallas / Atlantic City", era: "recent" },
  { term: "2021-2023", name: "Gyan Ranjan Mohanty", location: "Detroit, MI", convention: "Charlotte / Chicago", era: "recent" },
  { term: "2019-2021", name: "Kuku Das", location: "San Jose, CA", convention: "Virtual / Atlantic City", era: "recent" },
  { term: "2017-2019", name: "Lalatendu Mohanty", location: "Chicago, IL", convention: "Dearborn / Atlantic City", era: "recent" },
  { term: "2015-2017", name: "Sushmita Rajhans", location: "Columbus, OH", convention: "Salt Lake City / Rhode Island", era: "recent" },
  { term: "2013-2015", name: "Sikhanda Satapathy", location: "Austin, TX", convention: "Columbus / Washington DC", era: "growth" },
  { term: "2011-2013", name: "Annapurna Pandey", location: "Santa Cruz, CA", convention: "Seattle / Chicago", era: "growth" },
  { term: "2009-2011", name: "Dhirendra Kar", location: "Raleigh, NC", convention: "New Jersey / Detroit", era: "growth" },
  { term: "2007-2009", name: "Brundaban Patra", location: "Maryland", convention: "Toronto / Chicago", era: "growth" },
  { term: "2005-2007", name: "Bijoy K. Misra", location: "Boston, MA", convention: "Houston / Dallas", era: "growth" },
  { term: "2003-2005", name: "Prasanta K. Behera", location: "Texas", convention: "Washington DC / Nashville", era: "growth" },
  { term: "2001-2003", name: "Sita K. Dash", location: "Minnesota", convention: "Chicago / New Jersey", era: "growth" },
  { term: "1999-2001", name: "Gopal K. Mohapatra", location: "Pennsylvania", convention: "Cleveland / Toronto", era: "founding" },
  { term: "1969-1971", name: "Dr. Bhabagrahi Misra", location: "Founding Era", convention: "Inaugural Convention, 1969", era: "founding" },
];

function PastLeadershipPage() {
  const [eraFilter, setEraFilter] = useState<"all" | "recent" | "growth" | "founding">("all");

  const filtered = pastPresidents.filter((p) => eraFilter === "all" || p.era === eraFilter);

  return (
    <div className="bg-[#F6F1E7] text-[#141A24]">
      {/* Header Banner */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="max-w-4xl space-y-4">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              Heritage of Service · 1969 to Present
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ପୂର୍ବତନ ନେତୃତ୍ୱ ଓ ଇତିହାସ
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              Past Leadership
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Saluting the dedicated volunteer leaders, visionaries, and conveners whose tireless commitment nurtured OSA from a small student gathering into a continent-wide diaspora institution.
            </p>
          </div>
        </div>
      </section>

      <PatternBanner motif="pacheri-stone" height={18} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20">
        <div className="grid lg:grid-cols-[2fr_1fr] gap-12 items-start">
          <div>
            <div className="border-b border-[#D1C5B4] pb-5 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold uppercase text-[#141A24]">
                  Chronological Roll of OSA Presidents
                </h2>
                <p className="text-sm text-[#6D737A] mt-1">
                  Elected leaders who guided the Society through 57+ annual terms.
                </p>
              </div>

              <div className="inline-flex flex-wrap gap-1.5 bg-white border border-[#D1C5B4] p-1 rounded-xl">
                {[
                  { key: "all", label: "All Eras" },
                  { key: "recent", label: "2015–Present" },
                  { key: "growth", label: "2001–2015" },
                  { key: "founding", label: "Founding" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setEraFilter(tab.key as any)}
                    className={`px-3 py-1.5 rounded-lg font-display text-xs font-bold uppercase transition-colors cursor-pointer ${
                      eraFilter === tab.key
                        ? "bg-[#B31842] text-white"
                        : "text-[#141A24] hover:bg-[#F6F1E7]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map((p) => (
                <div
                  key={p.term}
                  className="bg-white border border-[#D1C5B4] rounded-2xl p-6 hover:border-[#B31842] hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-black text-xs px-3 py-1 rounded-md bg-[#093060] text-[#ECA445]">
                        {p.term}
                      </span>
                      <span className="text-xs text-[#6D737A] flex items-center gap-1">
                        <MapPin size={12} className="text-[#B31842]" /> {p.location}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-black uppercase text-[#141A24]">
                      {p.name}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-[#D1C5B4]/50 flex items-center justify-between text-xs">
                    <span className="font-display uppercase tracking-wider text-[#B31842] font-bold flex items-center gap-1">
                      <Calendar size={12} /> Conventions:
                    </span>
                    <span className="text-[#141A24]/85 font-medium">{p.convention}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white border border-[#D1C5B4] rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="font-display text-base font-bold uppercase text-[#093060] border-b border-[#D1C5B4]/60 pb-2">
                1969 Founding Story
              </h3>
              <p className="text-xs text-[#141A24]/80 leading-relaxed font-sans">
                In the late 1960s, a handful of Odia students, scholars, and young professionals gathered in the American Midwest to celebrate their language and festivals. That small informal gathering blossomed into the continent-wide organization we cherish today.
              </p>
              <Link to="/activities/convention/past" className="btn-primary text-xs w-full text-center justify-center">
                Explore Past Conventions Archive
              </Link>
            </div>

            <div className="p-6 bg-[#093060] text-white rounded-2xl shadow-sm space-y-3">
              <Award size={24} className="text-[#ECA445]" />
              <h4 className="font-display text-base font-bold uppercase text-[#ECA445]">
                OSA Lifetime Achievement Awards
              </h4>
              <p className="text-xs text-white/85 leading-relaxed">
                Every year at the annual convention, OSA honors senior leaders with lifetime contribution and distinguished Odia awards.
              </p>
              <Link to="/activities/awards" className="inline-block text-xs font-display uppercase font-bold text-[#ECA445] underline">
                View Award Recipients ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
