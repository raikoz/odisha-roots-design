import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { PatternBanner } from "../components/PatternBanner";
import { membersData } from "../data/membersData";
import {
  ArrowLeft,
  MapPin,
  Shield,
  Calendar,
  Users,
  Send,
  CheckCircle2,
  Award,
  Globe,
  User,
} from "lucide-react";

export const Route = createFileRoute("/members/$memberId")({
  head: () => ({
    meta: [
      { title: "Member Profile & Details | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "View OSA member profile, chapter affiliation, membership tier, and send a direct community message.",
      },
    ],
  }),
  component: MemberDetailsPage,
});

function MemberDetailsPage() {
  const { memberId } = Route.useParams();
  const member = membersData.find((m) => m.id === memberId);

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!member) {
    return (
      <div className="bg-[#F6F1E7] text-[#141A24] min-h-[70vh] flex items-center justify-center px-5">
        <div className="max-w-md text-center space-y-4 bg-white border border-[#D1C5B4] rounded-2xl p-8 shadow-sm">
          <h1 className="font-display text-3xl font-black uppercase">Member Not Found</h1>
          <p className="text-sm text-[#6D737A]">
            The requested member profile could not be located in the public directory.
          </p>
          <Link to="/members/search" className="btn-primary text-xs inline-flex">
            <ArrowLeft size={14} /> Back to Member Directory
          </Link>
        </div>
      </div>
    );
  }

  const getTierBadgeClass = (type: string) => {
    switch (type) {
      case "Benefactor":
        return "bg-[#ECA445] text-[#093060]";
      case "Patron":
        return "bg-[#093060] text-white";
      case "Permanent Life":
        return "bg-[#B31842] text-white";
      case "Student":
        return "bg-[#728C69] text-white";
      default:
        return "bg-[#E2D2BB] text-[#141A24]";
    }
  };

  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#F6F1E7] text-[#141A24] min-h-screen">
      {/* Profile Hero Header */}
      <section className="bg-[#093060] text-white py-14 md:py-20 border-b-4 border-[#B31842]">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10 space-y-6">
          <Link
            to="/members/search"
            className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#ECA445] hover:underline"
          >
            <ArrowLeft size={14} /> Back to Member Directory
          </Link>

          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
            <div className="w-24 h-24 rounded-2xl bg-[#ECA445] text-[#093060] font-display text-3xl font-black flex items-center justify-center shrink-0 shadow-xl border-2 border-white/30">
              {initials}
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-display font-black uppercase tracking-wider ${getTierBadgeClass(
                    member.membershipType
                  )}`}
                >
                  {member.membershipType} Member
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold uppercase bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  {member.status}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
                {member.name}
              </h1>

              {member.title && (
                <p className="font-display text-sm font-bold uppercase tracking-wider text-[#ECA445]">
                  {member.title}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <PatternBanner motif="chakra-red" height={18} />

      {/* Main Details & Message Form */}
      <div className="mx-auto max-w-[1480px] px-5 py-12 md:px-10 lg:py-16">
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 items-start">
          {/* Left: Structured Member Details */}
          <div className="space-y-8">
            <div className="bg-white border border-[#D1C5B4] rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="font-display text-xl font-bold uppercase text-[#141A24] border-b border-[#D1C5B4]/60 pb-3 flex items-center gap-2">
                <User size={20} className="text-[#B31842]" /> Member Profile Information
              </h2>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-xl bg-[#F6F1E7] border border-[#D1C5B4]/60 space-y-1">
                  <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#6D737A] flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#B31842]" /> Location
                  </span>
                  <p className="font-display text-base font-bold text-[#141A24]">
                    {member.city}{member.state ? `, ${member.state}` : ""}
                  </p>
                  <p className="text-xs text-[#6D737A] flex items-center gap-1">
                    <Globe size={12} /> {member.country}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F6F1E7] border border-[#D1C5B4]/60 space-y-1">
                  <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#6D737A] flex items-center gap-1.5">
                    <Shield size={13} className="text-[#093060]" /> Regional Chapter
                  </span>
                  <p className="font-display text-base font-bold text-[#141A24]">
                    {member.chapter}
                  </p>
                  <Link
                    to="/chapters"
                    className="text-xs font-display font-bold uppercase text-[#B31842] hover:underline inline-block"
                  >
                    Explore Chapters →
                  </Link>
                </div>

                <div className="p-4 rounded-xl bg-[#F6F1E7] border border-[#D1C5B4]/60 space-y-1">
                  <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#6D737A] flex items-center gap-1.5">
                    <Users size={13} className="text-[#B31842]" /> Spouse / Family
                  </span>
                  <p className="font-display text-base font-bold text-[#141A24]">
                    {member.spouse || "Not listed"}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F6F1E7] border border-[#D1C5B4]/60 space-y-1">
                  <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#6D737A] flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#093060]" /> Member Since
                  </span>
                  <p className="font-display text-base font-bold text-[#141A24]">
                    {member.memberSince}
                  </p>
                </div>
              </div>

              {member.bio && (
                <div className="pt-2 space-y-2">
                  <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#6D737A] flex items-center gap-1.5">
                    <Award size={13} className="text-[#ECA445]" /> Community Involvement & Bio
                  </span>
                  <blockquote className="p-5 rounded-xl bg-[#F6F1E7] border-l-4 border-[#ECA445] text-sm text-[#141A24]/90 leading-relaxed italic">
                    "{member.bio}"
                  </blockquote>
                </div>
              )}
            </div>
          </div>

          {/* Right: Direct Community Message */}
          <div className="bg-white border border-[#D1C5B4] rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-display text-xl font-bold uppercase text-[#141A24] border-b border-[#D1C5B4]/60 pb-3 mb-5 flex items-center gap-2">
              <Send size={18} className="text-[#B31842]" /> Send Message to {member.name.split(" ")[0]}
            </h2>

            {sent ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="font-display text-xl font-black uppercase text-[#141A24]">
                  Message Dispatched!
                </h3>
                <p className="text-xs text-[#6D737A] leading-relaxed">
                  Your message has been securely routed to <strong>{member.name}</strong> ({member.chapter}). Replies will be sent to your email address.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setSubject("");
                    setMessage("");
                  }}
                  className="btn-outline text-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-4">
                <div>
                  <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D1C5B4] bg-[#F6F1E7] text-sm focus:outline-none focus:border-[#B31842]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D1C5B4] bg-[#F6F1E7] text-sm focus:outline-none focus:border-[#B31842]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Chapter event, mentorship, or greeting"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D1C5B4] bg-[#F6F1E7] text-sm focus:outline-none focus:border-[#B31842]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Write your message for ${member.name}...`}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D1C5B4] bg-[#F6F1E7] text-sm focus:outline-none focus:border-[#B31842]"
                  />
                </div>
                <button type="submit" className="btn-primary w-full text-xs">
                  <Send size={14} /> Send Secure Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
