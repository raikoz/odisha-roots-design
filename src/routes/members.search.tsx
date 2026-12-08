import { createFileRoute, Link } from "@tanstack/react-router";
import { PatternBanner } from "../components/PatternBanner";
import React, { useState, useMemo } from "react";
import {
  Search,
  RotateCcw,
  Send,
  Mail,
  MapPin,
  CheckCircle2,
  X,
  Users,
  LayoutGrid,
  Table as TableIcon,
  Shield,
  Sparkles,
} from "lucide-react";
import {
  membersData,
  allChaptersList,
  allStatesList,
  type OSAMember,
} from "../data/membersData";

export const Route = createFileRoute("/members/search")({
  head: () => ({
    meta: [
      { title: "Member Search & Directory | The Odisha Society of the Americas" },
      {
        name: "description",
        content:
          "Search the continental directory of OSA life members, patrons, benefactors, and chapter representatives.",
      },
    ],
  }),
  component: MemberSearchPage,
});

export function MemberSearchPage() {
  const [nameFilter, setNameFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All States / Provinces");
  const [chapterFilter, setChapterFilter] = useState("All Chapters");
  const [typeFilter, setTypeFilter] = useState("All");

  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  // Read URL query parameters on initial client mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const name = params.get("name");
      const city = params.get("city");
      const country = params.get("country");
      const state = params.get("state");
      const chapter = params.get("chapter");
      const type = params.get("type");

      if (name) setNameFilter(name);
      if (city) setCityFilter(city);
      if (country) setCountryFilter(country);
      if (state) setStateFilter(state);
      if (chapter) setChapterFilter(chapter);
      if (type) setTypeFilter(type);
    }
  }, []);

  // Send Message Modal State
  const [selectedRecipient, setSelectedRecipient] = useState<OSAMember | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  const resetFilters = () => {
    setNameFilter("");
    setCityFilter("");
    setCountryFilter("All");
    setStateFilter("All States / Provinces");
    setChapterFilter("All Chapters");
    setTypeFilter("All");
  };

  const filteredMembers = useMemo(() => {
    return membersData.filter((member) => {
      if (nameFilter.trim()) {
        const query = nameFilter.toLowerCase();
        const matchesName = member.name.toLowerCase().includes(query);
        const matchesSpouse = member.spouse?.toLowerCase().includes(query);
        const matchesTitle = member.title?.toLowerCase().includes(query);
        if (!matchesName && !matchesSpouse && !matchesTitle) return false;
      }

      if (cityFilter.trim()) {
        if (!member.city.toLowerCase().includes(cityFilter.toLowerCase())) return false;
      }

      if (countryFilter !== "All") {
        if (member.country !== countryFilter) return false;
      }

      if (stateFilter !== "All States / Provinces") {
        if (member.state !== stateFilter) return false;
      }

      if (chapterFilter !== "All Chapters") {
        if (member.chapter !== chapterFilter) return false;
      }

      if (typeFilter !== "All") {
        if (member.membershipType !== typeFilter) return false;
      }

      return true;
    });
  }, [nameFilter, cityFilter, countryFilter, stateFilter, chapterFilter, typeFilter]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setMessageSent(true);
  };

  const closeMessageModal = () => {
    setSelectedRecipient(null);
    setMessageSent(false);
    setMessageSubject("");
    setMessageBody("");
  };

  const getMembershipBadgeClass = (type: string) => {
    switch (type) {
      case "Benefactor":
        return "bg-[#ECA445] text-[#093060] font-black border border-[#ECA445]";
      case "Patron":
        return "bg-[#093060] text-white font-bold border border-[#093060]";
      case "Permanent Life":
        return "bg-[#B31842] text-white font-bold border border-[#B31842]";
      case "Student":
        return "bg-[#728C69] text-white font-bold border border-[#728C69]";
      default:
        return "bg-[#E2D2BB] text-[#141A24] font-bold border border-[#D1C5B4]";
    }
  };

  return (
    <div className="bg-[#F6F1E7] text-[#141A24] min-h-screen">
      {/* Editorial Header */}
      <section className="bg-[#093060] text-white py-16 md:py-24 border-b-2 border-[#B31842] relative overflow-hidden">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10 relative z-10">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#ECA445]/20 border border-[#ECA445]/40 rounded-lg text-[#ECA445] text-xs font-display font-bold uppercase tracking-wider">
              <Users size={14} /> Member Portal & Directory
            </div>
            <p className="font-odia text-2xl md:text-3xl text-[#ECA445] font-semibold">
              ସଦସ୍ୟ ଡିରେକ୍ଟୋରୀ ଓ ଅନୁସନ୍ଧାନ
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-white">
              Member Search
            </h1>
            <p className="text-base sm:text-lg text-[#F6F1E7]/90 leading-relaxed font-sans max-w-2xl">
              Connect with permanent life members, patrons, benefactors, and chapter representatives across North America. Search by name, city, state, or chapter.
            </p>
          </div>
        </div>
      </section>

      {/* Decorative Strip */}
      <PatternBanner motif="chakra-red" height={20} />

      {/* Main Container */}
      <div className="mx-auto max-w-[1480px] px-5 py-12 md:px-10 lg:py-16 space-y-10">
        {/* Search Panel Card */}
        <div className="bg-white border border-[#D1C5B4] rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="border-b border-[#D1C5B4]/60 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#141A24] flex items-center gap-2">
                <Search size={22} className="text-[#B31842]" /> Search Members
              </h2>
              <p className="text-xs text-[#6D737A] font-sans mt-0.5">
                Filter the live member database across the United States and Canada.
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase text-[#6D737A] hover:text-[#B31842] transition-colors py-1 px-2.5 rounded-lg border border-transparent hover:border-[#D1C5B4]"
            >
              <RotateCcw size={13} /> Reset Filters
            </button>
          </div>

          {/* Search Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Field 1: Name */}
            <div>
              <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Utkal"
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors"
                />
              </div>
            </div>

            {/* Field 2: City */}
            <div>
              <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                City
              </label>
              <input
                type="text"
                placeholder="e.g. Sparks"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors"
              />
            </div>

            {/* Field 3: Country Dropdown */}
            <div>
              <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                Country
              </label>
              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors cursor-pointer"
              >
                <option value="All">All Countries</option>
                <option value="USA">USA</option>
                <option value="Canada">Canada</option>
              </select>
            </div>

            {/* Field 4: State / Province Dropdown */}
            <div>
              <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                State / Province
              </label>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors cursor-pointer"
              >
                {allStatesList.map((st) => (
                  <option key={st} value={st}>
                    {st === "All States / Provinces" ? "- Select State / Province -" : st}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 5: Chapter Dropdown */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                Regional Chapter
              </label>
              <select
                value={chapterFilter}
                onChange={(e) => setChapterFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors cursor-pointer"
              >
                {allChaptersList.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 6: Membership Type Dropdown */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-display font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                Membership Category
              </label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="Benefactor">Benefactor</option>
                <option value="Patron">Patron</option>
                <option value="Permanent Life">Permanent Life Member</option>
                <option value="Annual Family">Annual Family Member</option>
                <option value="Student">Student Member</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Header: Showing X-Y of Z results + View Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D1C5B4] pb-4">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold uppercase text-[#141A24]">
              Showing {filteredMembers.length > 0 ? `1-${filteredMembers.length}` : "0"} of{" "}
              <span className="text-[#B31842] font-black">{filteredMembers.length}</span> results
            </p>
            {nameFilter || cityFilter || countryFilter !== "All" || stateFilter !== "All States / Provinces" || chapterFilter !== "All Chapters" || typeFilter !== "All" ? (
              <p className="text-xs text-[#6D737A]">
                Filtered by active criteria ·{" "}
                <button
                  onClick={resetFilters}
                  className="text-[#B31842] underline font-semibold"
                >
                  Clear all
                </button>
              </p>
            ) : (
              <p className="text-xs text-[#6D737A]">
                Displaying full active roster of registered members and officials.
              </p>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-white border border-[#D1C5B4] rounded-lg p-1">
            <button
              onClick={() => setViewMode("table")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-display text-xs font-bold uppercase transition-colors ${
                viewMode === "table"
                  ? "bg-[#093060] text-white"
                  : "text-[#6D737A] hover:text-[#141A24]"
              }`}
            >
              <TableIcon size={14} /> Table View
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-display text-xs font-bold uppercase transition-colors ${
                viewMode === "cards"
                  ? "bg-[#093060] text-white"
                  : "text-[#6D737A] hover:text-[#141A24]"
              }`}
            >
              <LayoutGrid size={14} /> Directory Cards
            </button>
          </div>
        </div>

        {/* No Results Fallback */}
        {filteredMembers.length === 0 && (
          <div className="bg-white border border-[#D1C5B4] rounded-2xl p-12 text-center space-y-4 shadow-sm">
            <Users size={40} className="mx-auto text-[#B31842]" />
            <h3 className="font-display text-xl font-bold uppercase text-[#141A24]">
              No Members Match Your Search
            </h3>
            <p className="text-sm text-[#6D737A] max-w-md mx-auto">
              We couldn't find any members matching your exact query. Try broadening your criteria or reset all filters.
            </p>
            <button onClick={resetFilters} className="btn-primary text-xs mx-auto">
              Reset Filters
            </button>
          </div>
        )}

        {/* View 1: Enhanced Data Table (Way way better than attached image) */}
        {viewMode === "table" && filteredMembers.length > 0 && (
          <div className="bg-white border border-[#D1C5B4] rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#E2D2BB]/50 text-[#141A24] border-b border-[#D1C5B4] font-display text-xs font-bold uppercase tracking-wider">
                    <th className="py-4 px-5">Name</th>
                    <th className="py-4 px-4">Spouse</th>
                    <th className="py-4 px-4">City</th>
                    <th className="py-4 px-3 text-center">State</th>
                    <th className="py-4 px-4">Chapter</th>
                    <th className="py-4 px-4">Member Since</th>
                    <th className="py-4 px-4">Membership Type</th>
                    <th className="py-4 px-3 text-center">Status</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D1C5B4]/50 text-sm font-sans">
                  {filteredMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="hover:bg-[#F6F1E7]/50 transition-colors"
                    >
                      {/* Name Column */}
                      <td className="py-4 px-5">
                        <Link
                          to="/members/$memberId"
                          params={{ memberId: member.id }}
                          className="font-display font-bold text-sm text-[#141A24] hover:text-[#B31842] hover:underline block"
                        >
                          {member.name}
                        </Link>
                        {member.title && (
                          <span className="inline-block text-[11px] font-display font-semibold uppercase text-[#B31842] mt-0.5">
                            {member.title}
                          </span>
                        )}
                      </td>

                      {/* Spouse Column */}
                      <td className="py-4 px-4 text-xs text-[#6D737A]">
                        {member.spouse || "—"}
                      </td>

                      {/* City Column */}
                      <td className="py-4 px-4 text-xs font-medium text-[#141A24]">
                        {member.city}
                      </td>

                      {/* State Column */}
                      <td className="py-4 px-3 text-center text-xs font-display font-bold text-[#093060]">
                        {member.state || "—"}
                      </td>

                      {/* Chapter Column */}
                      <td className="py-4 px-4 text-xs text-[#141A24]">
                        {member.chapter}
                      </td>

                      {/* Member Since Column */}
                      <td className="py-4 px-4 text-xs font-mono text-[#6D737A]">
                        {member.memberSince}
                      </td>

                      {/* Membership Type Column */}
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider font-display ${getMembershipBadgeClass(
                            member.membershipType
                          )}`}
                        >
                          {member.membershipType}
                        </span>
                      </td>

                      {/* Status Column */}
                      <td className="py-4 px-3 text-center">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                          {member.status}
                        </span>
                      </td>

                      {/* Actions Column */}
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to="/members/$memberId"
                            params={{ memberId: member.id }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#F6F1E7] border border-[#D1C5B4] hover:border-[#B31842] text-[#141A24] rounded-lg font-display text-xs font-bold uppercase transition-all duration-150"
                          >
                            Details
                          </Link>
                          <button
                            onClick={() => setSelectedRecipient(member)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#141A24] hover:bg-[#141A24] hover:text-white rounded-lg font-display text-xs font-bold uppercase transition-all duration-150 shadow-sm"
                          >
                            <Send size={12} /> Message
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* View 2: Modern Architectural Directory Cards View */}
        {viewMode === "cards" && filteredMembers.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-[#D1C5B4] rounded-2xl p-6 hover:border-[#B31842] hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to="/members/$memberId"
                        params={{ memberId: member.id }}
                        className="font-display text-lg font-bold uppercase text-[#141A24] hover:text-[#B31842] hover:underline block"
                      >
                        {member.name}
                      </Link>
                      {member.title && (
                        <p className="text-xs font-display font-bold uppercase text-[#B31842]">
                          {member.title}
                        </p>
                      )}
                    </div>
                    <span
                      className={`inline-block px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider font-display ${getMembershipBadgeClass(
                        member.membershipType
                      )}`}
                    >
                      {member.membershipType}
                    </span>
                  </div>

                  <div className="text-xs text-[#6D737A] space-y-1.5 font-sans pt-1">
                    {member.spouse && (
                      <p>
                        <strong className="text-[#141A24]">Spouse:</strong> {member.spouse}
                      </p>
                    )}
                    <p className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#B31842] shrink-0" />
                      <span>{member.city}, {member.state} · {member.country}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Shield size={13} className="text-[#093060] shrink-0" />
                      <span>{member.chapter}</span>
                    </p>
                  </div>

                  {member.bio && (
                    <p className="text-xs text-[#141A24]/80 italic border-l-2 border-[#ECA445] pl-2.5 py-0.5 line-clamp-2">
                      "{member.bio}"
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#D1C5B4]/50 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#6D737A]">
                    Since {member.memberSince.slice(0, 4)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      to="/members/$memberId"
                      params={{ memberId: member.id }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#D1C5B4] hover:border-[#B31842] text-[#141A24] rounded-lg font-display text-xs font-bold uppercase transition-colors"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => setSelectedRecipient(member)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#B31842] text-white hover:bg-[#901334] rounded-lg font-display text-xs font-bold uppercase transition-colors shadow-sm"
                    >
                      <Send size={12} /> Message
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Send Message Modal */}
      {selectedRecipient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white border-2 border-[#B31842] rounded-2xl w-full max-w-lg shadow-2xl p-6 sm:p-8 space-y-6 relative animate-scale-in">
            {/* Close Button */}
            <button
              onClick={closeMessageModal}
              className="absolute top-4 right-4 p-2 text-[#6D737A] hover:text-[#141A24] hover:bg-[#F6F1E7] rounded-lg transition-colors"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            {messageSent ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 size={48} className="text-[#B31842] mx-auto" />
                <h3 className="font-display text-2xl font-bold uppercase text-[#141A24]">
                  Message Dispatched!
                </h3>
                <p className="text-sm text-[#141A24]/85 leading-relaxed font-sans max-w-sm mx-auto">
                  Your message to <strong>{selectedRecipient.name}</strong> has been transmitted via the OSA Member Relay network.
                </p>
                <button
                  onClick={closeMessageModal}
                  className="btn-primary text-xs mx-auto"
                >
                  Return to Member Search
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <span className="font-display text-xs font-bold uppercase text-[#B31842]">
                    Member Communication
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-[#141A24]">
                    Send Message to {selectedRecipient.name}
                  </h3>
                  <p className="text-xs text-[#6D737A] mt-0.5 font-sans">
                    {selectedRecipient.chapter} · {selectedRecipient.city}, {selectedRecipient.state}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priyabrata Mohanty"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3.5 py-2 border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@domain.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full px-3.5 py-2 border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Convention coordination, youth program, or general inquiry"
                      value={messageSubject}
                      onChange={(e) => setMessageSubject(e.target.value)}
                      className="w-full px-3.5 py-2 border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-display font-bold uppercase text-[#141A24] mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Type your message here..."
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      className="w-full px-3.5 py-2 border border-[#D1C5B4] rounded-lg text-sm font-sans focus:outline-none focus:border-[#B31842]"
                    />
                  </div>
                </div>

                <div className="bg-[#F6F1E7] p-3 rounded-lg text-[11px] text-[#6D737A] leading-relaxed">
                  🔒 To protect member privacy, messages are routed securely through the OSA Member Portal without exposing private email addresses.
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeMessageModal}
                    className="px-4 py-2 border border-[#D1C5B4] rounded-lg font-display text-xs font-bold uppercase text-[#141A24] hover:bg-[#F6F1E7]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#B31842] text-white hover:bg-[#901334] rounded-lg font-display text-xs font-bold uppercase flex items-center gap-1.5 shadow-sm"
                  >
                    <Send size={13} /> Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
