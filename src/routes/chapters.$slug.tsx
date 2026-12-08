import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { PatternBanner } from "../components/PatternBanner";
import { chaptersData } from "../data/chaptersData";
import { EventRegistrationModal } from "../components/EventRegistrationModal";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Mail,
  MapPin,
  Users,
  Laptop,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/chapters/$slug")({
  head: () => ({
    meta: [
      { title: "Regional Chapter Details | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "Explore local OSA chapter events, leadership, community activities, and regional landmarks.",
      },
    ],
  }),
  component: ChapterDetailPage,
});

function ChapterDetailPage() {
  const { slug } = Route.useParams();
  const chapter = chaptersData.find((c) => c.slug === slug);

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    date?: string;
    location?: string;
    type?: "online" | "in-person";
  }>({ isOpen: false, title: "" });

  if (!chapter) {
    return (
      <div className="bg-[#F6F1E7] text-[#141A24] min-h-[70vh] flex items-center justify-center px-5">
        <div className="max-w-md text-center space-y-4 bg-white border border-[#D1C5B4] rounded-2xl p-8 shadow-sm">
          <h1 className="font-display text-3xl font-black uppercase">Chapter Not Found</h1>
          <p className="text-sm text-[#6D737A]">
            The requested regional chapter could not be found.
          </p>
          <Link to="/chapters" className="btn-primary text-xs inline-flex">
            <ArrowLeft size={14} /> Back to All Chapters
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F1E7] text-[#141A24] min-h-screen">
      {/* Chapter Hero with Famous Place Background & Chapter Logo */}
      <section className="relative bg-[#093060] text-white py-16 md:py-24 border-b-4 border-[#B31842] overflow-hidden">
        <img
          src={chapter.landmarkImage}
          alt={chapter.landmarkName}
          onError={(e) => {
            e.currentTarget.src = "/assets/images/diaspora_fellowship.jpg";
          }}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#093060]/95 via-[#093060]/80 to-[#141A24]/75" />

        <div className="mx-auto max-w-[1480px] px-5 md:px-10 relative z-10 space-y-6">
          <Link
            to="/chapters"
            className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#ECA445] hover:underline"
          >
            <ArrowLeft size={14} /> All Regional Chapters
          </Link>

          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
            {/* Chapter Logo Crest */}
            <div
              className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${chapter.accentGradient} border-2 border-[#ECA445] flex flex-col items-center justify-center shrink-0 shadow-2xl`}
            >
              <img
                src="/assets/osa_logo_white.png"
                alt={`${chapter.name} Emblem`}
                className="h-8 w-auto object-contain mb-1 opacity-95"
              />
              <span className="font-display text-xs font-black uppercase tracking-widest text-[#ECA445]">
                {chapter.shortCode}
              </span>
            </div>

            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-[#ECA445] text-[#093060] font-display text-xs font-black uppercase tracking-wider">
                  {chapter.state}
                </span>
                <span className="px-3 py-1 rounded-md bg-white/15 border border-white/25 text-white font-display text-xs font-semibold flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#ECA445]" /> {chapter.landmarkName}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-white">
                {chapter.name}
              </h1>

              <p className="text-base text-[#F6F1E7]/90 font-sans">
                Serving {chapter.region} ·{" "}
                <a href={`mailto:${chapter.contact}`} className="text-[#ECA445] hover:underline font-semibold">
                  {chapter.contact}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PatternBanner motif="chakra-blue" height={18} />

      {/* Chapter Content: Events, People, Ongoing Activities */}
      <div className="mx-auto max-w-[1480px] px-5 py-14 md:px-10 lg:py-20 space-y-16">
        {/* 1. Chapter Events */}
        <section className="space-y-6">
          <div className="border-b border-[#D1C5B4] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="section-kicker text-[#B31842]">Regional Calendar</span>
              <h2 className="font-display text-3xl font-black uppercase text-[#141A24] mt-1">
                Chapter Events
              </h2>
            </div>
            <a
              href={`mailto:${chapter.contact}`}
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase text-[#093060] hover:underline"
            >
              <Mail size={14} className="text-[#B31842]" /> Contact Chapter Desk
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {chapter.events.map((ev) => (
              <div
                key={ev.title}
                className="bg-white border border-[#D1C5B4] rounded-2xl p-6 shadow-sm hover:border-[#B31842] transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-display font-black uppercase ${
                        ev.type === "online"
                          ? "bg-[#093060] text-white"
                          : "bg-[#ECA445] text-[#093060]"
                      }`}
                    >
                      {ev.type === "online" ? <Laptop size={12} /> : <Users size={12} />}
                      {ev.type === "online" ? "Online" : "In-Person"}
                    </span>
                    <span className="text-xs font-display font-bold text-[#B31842] flex items-center gap-1">
                      <CalendarDays size={13} /> {ev.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-black uppercase text-[#141A24]">
                    {ev.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#6D737A] flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#093060]" /> {ev.location}
                  </p>
                  <p className="text-sm text-[#141A24]/85 font-sans leading-relaxed">
                    {ev.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setModalState({
                      isOpen: true,
                      title: `${chapter.name}: ${ev.title}`,
                      date: ev.date,
                      location: ev.location,
                      type: ev.type,
                    })
                  }
                  className="btn-primary text-xs w-full justify-center"
                >
                  Register for Event <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Chapter People & Ongoing Community Activities */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
          {/* People / Leadership */}
          <section className="bg-white border border-[#D1C5B4] rounded-2xl p-7 md:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#D1C5B4]/60 pb-3">
              <span className="section-kicker text-[#093060]">Chapter Stewardship</span>
              <h2 className="font-display text-2xl font-black uppercase text-[#141A24] mt-1">
                Chapter People &amp; Coordinators
              </h2>
            </div>

            <div className="space-y-4">
              {chapter.people.map((person) => (
                <div
                  key={person.name}
                  className="p-4 rounded-xl bg-[#F6F1E7] border border-[#D1C5B4]/60 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#093060] text-[#ECA445] font-display text-sm font-black flex items-center justify-center shrink-0">
                      {person.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold uppercase text-[#141A24]">
                        {person.name}
                      </h3>
                      <p className="text-xs font-display font-semibold text-[#B31842] uppercase">
                        {person.role}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#6D737A] font-sans flex items-center gap-1 shrink-0">
                    <MapPin size={12} /> {person.city}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Ongoing Community Activities */}
          <section className="bg-[#093060] text-white rounded-2xl p-7 md:p-8 shadow-md space-y-6">
            <div className="border-b border-white/15 pb-3">
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-[#ECA445]">
                <Sparkles size={13} /> Year-Round Impact
              </span>
              <h2 className="font-display text-2xl font-black uppercase text-white mt-1">
                Ongoing Community Activities
              </h2>
            </div>

            <ul className="space-y-4">
              {chapter.activities.map((act) => (
                <li key={act} className="flex items-start gap-3 text-sm text-[#F6F1E7]/90 leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#ECA445] shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link to="/register" className="btn-gold text-xs w-full justify-center">
                Join {chapter.name} <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        </div>
      </div>

      <EventRegistrationModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, title: "" })}
        eventTitle={modalState.title}
        eventDate={modalState.date}
        eventLocation={modalState.location}
        eventType={modalState.type}
        eventDesigner={chapter.name}
        eventImage={chapter.landmarkImage}
      />
    </div>
  );
}
