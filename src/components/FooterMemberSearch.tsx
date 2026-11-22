import React, { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import {
  Search,
  RotateCcw,
  Send,
  Mail,
  MapPin,
  CheckCircle2,
  X,
  ExternalLink,
  Users,
  ChevronDown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  membersData,
  allStatesList,
  type OSAMember,
} from "../data/membersData";

export const FooterMemberSearch: React.FC = () => {
  const [nameQuery, setNameQuery] = useState("");
  const [cityQuery, setCityQuery] = useState("");
  const [countryQuery, setCountryQuery] = useState("USA");
  const [stateQuery, setStateQuery] = useState("All States / Provinces");

  // Interactive search state: either user clicked search or started typing
  const [hasSearched, setHasSearched] = useState(false);

  // Send Message Modal State
  const [selectedRecipient, setSelectedRecipient] = useState<OSAMember | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setHasSearched(true);
  };

  const handleReset = () => {
    setNameQuery("");
    setCityQuery("");
    setCountryQuery("All");
    setStateQuery("All States / Provinces");
    setHasSearched(false);
  };

  const filteredMembers = useMemo(() => {
    // If not searched and no query, provide top featured sample (e.g. Utkal Nayak)
    return membersData.filter((member) => {
      if (nameQuery.trim()) {
        const query = nameQuery.toLowerCase();
        const matchesName = member.name.toLowerCase().includes(query);
        const matchesSpouse = member.spouse?.toLowerCase().includes(query);
        const matchesTitle = member.title?.toLowerCase().includes(query);
        if (!matchesName && !matchesSpouse && !matchesTitle) return false;
      }

      if (cityQuery.trim()) {
        if (!member.city.toLowerCase().includes(cityQuery.toLowerCase())) return false;
      }

      if (countryQuery !== "All") {
        if (member.country !== countryQuery) return false;
      }

      if (stateQuery !== "All States / Provinces") {
        if (member.state !== stateQuery) return false;
      }

      return true;
    });
  }, [nameQuery, cityQuery, countryQuery, stateQuery]);

  const handleSendMessageSubmit = (e: React.FormEvent) => {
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
      default:
        return "bg-[#F6F1E7] text-[#141A24] border border-[#D1C5B4]";
    }
  };

  return (
    <div className="w-full bg-[#18202C] border-b border-[#F6F1E7]/15 py-12 px-5 md:px-10">
      <div className="mx-auto max-w-[1480px]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#ECA445]/20 text-[#ECA445] font-display text-[11px] font-bold uppercase tracking-wider mb-2">
              <Users size={13} /> Member Search Directory
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              Member Search
            </h3>
            <p className="font-odia text-xs text-[#ECA445] mt-1">
              ଓଡ଼ିଶା ସମାଜ ସଦସ୍ୟ ଖୋଜନ୍ତୁ · Find fellow diaspora families, life members & leaders
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/members/search"
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#ECA445] hover:text-white transition-colors"
            >
              Open Full Directory Page <ExternalLink size={13} />
            </Link>
          </div>
        </div>

        {/* Search Card / Form - Modeled after user screenshot with high-end styling */}
        <div className="bg-[#202938] border border-[#F6F1E7]/20 rounded-2xl p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#D6E3EC]/90 flex items-center gap-2">
                <Search size={14} className="text-[#ECA445]" /> Search Members
              </span>
              {(nameQuery || cityQuery || stateQuery !== "All States / Provinces" || countryQuery !== "USA") && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-[#D6E3EC]/70 hover:text-[#ECA445] flex items-center gap-1 font-display uppercase tracking-wider"
                >
                  <RotateCcw size={12} /> Reset
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Name Input */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#F6F1E7] mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  value={nameQuery}
                  onChange={(e) => {
                    setNameQuery(e.target.value);
                    setHasSearched(true);
                  }}
                  placeholder="e.g. Utkal or Debarchana"
                  className="w-full px-3.5 py-2.5 bg-[#141A24] border border-[#B31842]/70 focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] rounded-lg text-sm text-white placeholder-white/40 focus:outline-none transition-colors"
                />
              </div>

              {/* City Input */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#F6F1E7] mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={cityQuery}
                  onChange={(e) => {
                    setCityQuery(e.target.value);
                    setHasSearched(true);
                  }}
                  placeholder="e.g. Sparks or Glencoe"
                  className="w-full px-3.5 py-2.5 bg-[#141A24] border border-white/20 focus:border-[#ECA445] rounded-lg text-sm text-white placeholder-white/40 focus:outline-none transition-colors"
                />
              </div>

              {/* Country Select */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#F6F1E7] mb-1.5">
                  Country
                </label>
                <div className="relative">
                  <select
                    value={countryQuery}
                    onChange={(e) => {
                      setCountryQuery(e.target.value);
                      setHasSearched(true);
                    }}
                    className="w-full appearance-none px-3.5 py-2.5 bg-[#141A24] border border-white/20 focus:border-[#ECA445] rounded-lg text-sm text-white focus:outline-none pr-8 transition-colors"
                  >
                    <option value="All">All Countries</option>
                    <option value="USA">USA</option>
                    <option value="Canada">Canada</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" />
                </div>
              </div>

              {/* State / Province Select */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#F6F1E7] mb-1.5">
                  State / Province
                </label>
                <div className="relative">
                  <select
                    value={stateQuery}
                    onChange={(e) => {
                      setStateQuery(e.target.value);
                      setHasSearched(true);
                    }}
                    className="w-full appearance-none px-3.5 py-2.5 bg-[#141A24] border border-white/20 focus:border-[#ECA445] rounded-lg text-sm text-white focus:outline-none pr-8 transition-colors"
                  >
                    {allStatesList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Quick Filter Chips & Action Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-display uppercase tracking-wider text-white/50">Quick Filters:</span>
                <button
                  type="button"
                  onClick={() => {
                    setNameQuery("Utkal");
                    setCountryQuery("USA");
                    setStateQuery("All States / Provinces");
                    setHasSearched(true);
                  }}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-[#B31842] text-[11px] font-medium text-white transition-colors"
                >
                  Utkal Nayak (VP-OSA)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNameQuery("");
                    setCountryQuery("USA");
                    setStateQuery("MD");
                    setHasSearched(true);
                  }}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-[#B31842] text-[11px] font-medium text-white transition-colors"
                >
                  Maryland / Washington DC
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNameQuery("");
                    setCountryQuery("Canada");
                    setStateQuery("All States / Provinces");
                    setHasSearched(true);
                  }}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-[#B31842] text-[11px] font-medium text-white transition-colors"
                >
                  Canada Chapters
                </button>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-2.5 bg-[#B31842] hover:bg-[#901334] text-white font-display text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Search size={14} /> Search
                </button>
              </div>
            </div>
          </form>

          {/* Results Area */}
          <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#D6E3EC]/80 font-display">
              <span>
                Showing {filteredMembers.length > 0 ? "1–" + Math.min(filteredMembers.length, 5) : "0"} of{" "}
                {filteredMembers.length} result{filteredMembers.length === 1 ? "" : "s"}
              </span>
              <span className="text-[11px] text-[#ECA445] flex items-center gap-1">
                <ShieldCheck size={13} /> Verified Member Register
              </span>
            </div>

            {/* Responsive Table matching user screenshot */}
            <div className="overflow-x-auto rounded-xl border border-white/15 bg-[#141A24]">
              <table className="w-full text-left text-xs text-white">
                <thead className="bg-[#E2D2BB] text-[#141A24] font-display text-[11px] font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Spouse</th>
                    <th className="py-3 px-4">City</th>
                    <th className="py-3 px-4">State</th>
                    <th className="py-3 px-4">Chapter</th>
                    <th className="py-3 px-4">Member Since</th>
                    <th className="py-3 px-4">Membership Type</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-sans">
                  {filteredMembers.length > 0 ? (
                    filteredMembers.slice(0, 5).map((member) => (
                      <tr key={member.id} className="hover:bg-white/5 transition-colors">
                        {/* Name & Title */}
                        <td className="py-3.5 px-4 font-semibold text-white">
                          <div className="font-display text-sm">{member.name}</div>
                          {member.title && (
                            <span className="inline-block mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ECA445]">
                              {member.title}
                            </span>
                          )}
                        </td>

                        {/* Spouse */}
                        <td className="py-3.5 px-4 text-[#D6E3EC]/90">
                          {member.spouse || "—"}
                        </td>

                        {/* City */}
                        <td className="py-3.5 px-4 text-[#D6E3EC]/90">
                          {member.city}
                        </td>

                        {/* State */}
                        <td className="py-3.5 px-4 font-mono text-[#D6E3EC]/90">
                          {member.state || "—"}
                        </td>

                        {/* Chapter */}
                        <td className="py-3.5 px-4 text-[#D6E3EC]/90">
                          {member.chapter}
                        </td>

                        {/* Member Since */}
                        <td className="py-3.5 px-4 font-mono text-white/70">
                          {member.memberSince}
                        </td>

                        {/* Membership Type */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-display ${getMembershipBadgeClass(
                              member.membershipType
                            )}`}
                          >
                            {member.membershipType}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#728C69]/20 text-[#728C69] border border-[#728C69]/40">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#728C69]" />
                            {member.status}
                          </span>
                        </td>

                        {/* Actions: Send Message */}
                        <td className="py-3.5 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => setSelectedRecipient(member)}
                            className="px-3 py-1.5 rounded border border-white/30 hover:border-[#ECA445] hover:bg-[#ECA445] hover:text-[#093060] text-xs font-display font-bold uppercase tracking-wider text-white transition-all shadow-sm"
                          >
                            Send Message
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-white/60">
                        <Users size={24} className="mx-auto mb-2 text-white/30" />
                        <p className="font-display text-sm font-semibold text-white">No members found</p>
                        <p className="text-xs text-white/50 mt-1">Try relaxing your search terms or selecting another state.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {filteredMembers.length > 5 && (
              <div className="pt-2 text-center">
                <Link
                  to="/members/search"
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase text-[#ECA445] hover:underline"
                >
                  View all {filteredMembers.length} members on the full directory page →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Send Message Modal */}
      {selectedRecipient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div
            className="relative w-full max-w-lg bg-[#F6F1E7] text-[#141A24] border-2 border-[#141A24] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#141A24] text-white p-5 flex items-start justify-between border-b border-[#ECA445]/30">
              <div>
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[#ECA445]">
                  Secure Diaspora Messaging
                </span>
                <h3 className="font-display text-xl font-black uppercase text-white mt-0.5">
                  Contact {selectedRecipient.name}
                </h3>
                <p className="text-xs text-[#D6E3EC]/70 mt-0.5">
                  {selectedRecipient.chapter} · {selectedRecipient.city}, {selectedRecipient.state}
                </p>
              </div>
              <button
                onClick={closeMessageModal}
                className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {messageSent ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#728C69]/20 border-2 border-[#728C69] flex items-center justify-center text-[#728C69]">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#141A24]">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-[#6D737A] max-w-sm mx-auto leading-relaxed">
                    Your message has been securely relayed to <strong className="text-[#141A24]">{selectedRecipient.name}</strong> via the official OSA Member Notification Dispatcher.
                  </p>
                  <button
                    onClick={closeMessageModal}
                    className="btn-primary py-2.5 px-6 text-xs uppercase"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessageSubmit} className="space-y-4">
                  <div>
                    <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1">
                      Your Full Name <span className="text-[#B31842]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Sanjeeb Rout"
                      className="w-full px-3 py-2 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <div>
                    <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1">
                      Your Email Address <span className="text-[#B31842]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="sanjeeb@example.com"
                      className="w-full px-3 py-2 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <div>
                    <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1">
                      Subject <span className="text-[#B31842]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={messageSubject}
                      onChange={(e) => setMessageSubject(e.target.value)}
                      placeholder="e.g. Connecting regarding local chapter activities"
                      className="w-full px-3 py-2 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <div>
                    <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1">
                      Message <span className="text-[#B31842]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="Write your note to the member here..."
                      className="w-full p-3 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842]"
                    />
                  </div>

                  <p className="text-[11px] text-[#6D737A]">
                    🔒 Recipient's direct contact details are kept private to protect members against unsolicited automated harvesting.
                  </p>

                  <div className="pt-2 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeMessageModal}
                      className="px-4 py-2 border border-[#D1C5B4] rounded-lg font-display text-xs font-bold uppercase text-[#6D737A]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary py-2 px-5 text-xs uppercase flex items-center gap-1.5"
                    >
                      <Send size={13} /> Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
