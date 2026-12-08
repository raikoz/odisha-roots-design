import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { PatternBanner } from "../components/PatternBanner";
import { Calendar, ArrowRight, X, Newspaper } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Community News & Press Releases | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "Latest news, cultural spotlights, convention announcements, and diaspora milestones from OSA chapters.",
      },
    ],
  }),
  component: NewsPage,
});

const newsItems = [
  {
    title: "Minneapolis Convention Center Finalized as Venue for OSA 57th Annual Convention",
    date: "February 24, 2026",
    category: "Convention 2026",
    image: "/assets/images/rath_yatra.jpg",
    lead: "The Host Organizing Committee has confirmed contract execution with the Minneapolis Convention Center, featuring world-class auditoriums, rehearsal stages, and cultural exhibition galleries.",
    details: "Hosted by the Minnesota Odia community, Milana Taranga 2026 will welcome over 3,000 attendees from July 2–4, 2026, featuring classical Odissi recitals, youth competitions, literary symposia, and entrepreneurship panels.",
  },
  {
    title: "Odia Literature & Poetry Virtual Conclave: Smrutire Piladina Announced",
    date: "February 15, 2026",
    category: "Cultural Arts",
    image: "/assets/images/odissi_dancer.jpg",
    lead: "Over 200 participants from across the US and Canada gathered virtually for a nostalgic evening celebrating legendary Odia poets and childhood folklore.",
    details: "Moderated by senior OSA literary coordinators, the evening featured recitations of classic Odia verses, musical tributes, and interactive storytelling sessions engaging youth members.",
  },
  {
    title: "Nominations Officially Open for OSA National Awards 2026",
    date: "January 28, 2026",
    category: "National Awards",
    image: "/assets/images/konark_wheel.jpg",
    lead: "The BOG Awards Selection Committee invites formal candidate nominations for the Lifetime Achievement and Distinguished Odia awards.",
    details: "Permanent OSA members in good standing may nominate accomplished leaders across arts, science, humanitarian service, and youth leadership ahead of the spring jury review.",
  },
  {
    title: "OSA Higher Education Committee Launches Spring Student Mentorship Cycle",
    date: "January 14, 2026",
    category: "Youth Mentorship",
    image: "/assets/images/diaspora_fellowship.jpg",
    lead: "Fifty Odia-American high school students paired with senior professionals in engineering, bio-medicine, and software technology for career counseling.",
    details: "The 12-week cohort includes college essay workshops, STEM research guidance, and one-on-one alumni mentorship calls.",
  },
  {
    title: "Winter Disaster Aid Dispatched for Coastal Odisha Community Hospitals",
    date: "December 20, 2025",
    category: "Humanitarian",
    image: "/assets/images/sambalpuri_loom.jpg",
    lead: "Medical supplies, pediatric blankets, and clean water filtration kits delivered to primary healthcare centers in Jagatsinghpur and Kendrapara districts.",
    details: "Coordinated jointly with local partner NGOs in Odisha, this winter relief drive reached over 1,200 rural families.",
  },
];

function NewsPage() {
  const [activeArticle, setActiveArticle] = useState<(typeof newsItems)[0] | null>(null);

  return (
    <div className="bg-[#F6F1E7] text-[#141A24]">
      {/* Header Banner */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="max-w-4xl space-y-4">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
              Press Releases & Dispatches
            </span>
            <p className="font-odia text-3xl md:text-4xl text-[#ECA445]">
              ସମ୍ବାଦ ଓ ସାଂସ୍କୃତିକ ବାର୍ତ୍ତା
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight leading-none">
              Community News
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Stay connected with breaking announcements, convention preparations, chapter events, and cultural milestones across North America.
            </p>
          </div>
        </div>
      </section>

      <PatternBanner motif="chakra-red" height={18} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1480px] px-5 py-16 md:px-10 lg:py-20">
        <div className="border-b border-[#D1C5B4] pb-4 mb-10">
          <h2 className="font-display text-3xl font-bold uppercase text-[#141A24]">
            Recent News Articles
          </h2>
          <p className="text-sm text-[#6D737A] mt-1">
            Verified dispatches issued by the National Executive Committee and Chapter Public Relations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#B31842] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Uniform 16:10 News Card Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#141A24]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141A24]/90 via-[#141A24]/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#B31842] text-white font-display text-[10px] font-bold uppercase tracking-wider shadow">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-sans text-[#ECA445] font-semibold flex items-center gap-1.5">
                      <Calendar size={12} /> {item.date}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-display text-lg font-bold uppercase text-[#141A24] group-hover:text-[#B31842] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#141A24]/80 leading-relaxed font-sans line-clamp-3">
                    {item.lead}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#B31842] hover:underline cursor-pointer"
                >
                  Read Full Dispatch <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#141A24]">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141A24] via-[#141A24]/40 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-black/50 text-white hover:bg-black/80 cursor-pointer"
                aria-label="Close article"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                <span className="inline-block px-2.5 py-0.5 bg-[#ECA445] text-[#093060] font-display text-[10px] font-black uppercase rounded">
                  {activeArticle.category}
                </span>
                <h3 className="font-display text-2xl font-black uppercase leading-tight">
                  {activeArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#6D737A] font-sans">
                <Newspaper size={14} className="text-[#B31842]" /> Published {activeArticle.date}
              </div>
              <p className="text-sm text-[#141A24] leading-relaxed font-sans font-medium">
                {activeArticle.lead}
              </p>
              <p className="text-sm text-[#141A24]/85 leading-relaxed font-sans">
                {activeArticle.details}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
