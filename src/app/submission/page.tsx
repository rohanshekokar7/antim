"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, FileText, Upload } from "lucide-react";

const timeline = [
  { milestone: "Call for papers & proposals opens", date: "15 Nov 2026 (IST)", status: "Open" },
  { milestone: "Submission deadline (Abstracts, Papers, Case Studies & Pitch Decks)", date: "20 Jan 2027, 23:59 IST", status: "Open" },
  { milestone: "Early bird registration deadline", date: "10 Jan 2027, 23:59 IST", status: "Open" },
  { milestone: "Notification of acceptance", date: "24 Jan 2027 (IST)", status: "Upcoming" },
  { milestone: "Final registration deadline", date: "27 Jan 2027, 23:59 IST", status: "Upcoming" },
  { milestone: "Conference dates (same as GES 2027)", date: "30 Jan – 1 Feb 2027 (IST)", status: "Upcoming" },
];

const tracks = [
  "Track 01: Zero-to-One Product Discovery & PMF",
  "Track 02: Startup Fundraising, Seed Capital & Unit Economics",
  "Track 03: AI-Native Products & DeepTech Commercialization",
  "Track 04: Go-To-Market, Growth Loops & Brand Building",
  "Track 05: Startup Operations, Founding Teams & Hiring",
  "Track 06: Founder Resilience, Governance & Global Expansion",
];

export default function SubmissionPage() {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [track, setTrack] = useState(tracks[0]);
  const [type, setType] = useState("Full Paper");
  const [abstract, setAbstract] = useState("");
  const [keywords, setKeywords] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [coAuthors, setCoAuthors] = useState("");
  const [fileName, setFileName] = useState("");
  const [originality, setOriginality] = useState(false);
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `GES-SUB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedId(id);
  };

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Entrepreneurship and Product Innovation Conference
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight">
            Submission Guidelines, Format &amp; Portal
          </h1>
          <p className="mt-3 max-w-3xl text-[#475569]">
            Review the official submission guidelines, formatting specifications, and deadline (<span className="font-bold text-[#0f172a]">20th January 2027, 23:59 IST</span>) for the Entrepreneurship and Product Innovation Conference (30 Jan – 1 Feb 2027 at IIT Kharagpur).
          </p>
        </div>

        {/* Submission Guidelines & Format Specs */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#e2e8f0] shadow-sm">
            <h2 className="font-space-grotesk text-xl font-bold text-[#0f172a] uppercase">
              Submission Guidelines
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569] leading-relaxed list-disc pl-5">
              <li>Submit original, unpublished work aligned with any of the 6 conference tracks.</li>
              <li>Accepted categories: Abstracts, Full Research Papers, Teaching Case Studies, and Product/Venture Pitch Decks.</li>
              <li>All submissions are due by <strong className="text-[#0f172a]">20th January 2027 (23:59 IST)</strong>.</li>
              <li>At least one author must complete Conference Registration to present in person at IIT Kharagpur (30 Jan – 1 Feb 2027).</li>
              <li>Submissions undergo editorial &amp; peer screening; plagiarism above 15% results in automatic rejection.</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#0f172a] p-6 sm:p-8 text-white shadow-sm">
            <h2 className="font-space-grotesk text-xl font-bold uppercase">
              Submission Format &amp; Structure
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80 leading-relaxed list-disc pl-5">
              <li><strong className="text-white">File Format:</strong> PDF or DOCX (max 10 MB; Pitch Decks in PDF).</li>
              <li><strong className="text-white">Typography &amp; Layout:</strong> A4 page, 1-inch margins, Times New Roman or Inter 11 pt, 1.5 line spacing.</li>
              <li><strong className="text-white">Length Limits:</strong> Abstracts 250–400 words; Full Papers 4,000–7,000 words; Case Studies 2,500–5,000 words; Pitch Decks 10–15 slides.</li>
              <li><strong className="text-white">Citation Style:</strong> APA 7th Edition or IEEE numbered references.</li>
              <li><strong className="text-white">Required Sections:</strong> Title, Author(s) &amp; Affiliation, Abstract, 4–6 Keywords, Introduction, Methodology/Design, Findings, and References.</li>
            </ul>
          </div>
        </section>

        {/* 6.1 Submission Timeline */}
        <section className="mb-16 rounded-3xl bg-white p-6 sm:p-10 border border-[#e2e8f0] shadow-sm">
          <div className="flex items-center gap-2.5 mb-6">
            <Calendar className="h-5 w-5 text-[#2563eb]" />
            <h2 className="font-space-grotesk text-xl sm:text-2xl font-bold text-[#0f172a] uppercase">
              Important Dates &amp; Milestones
            </h2>
          </div>
          <div className="divide-y divide-[#f1f5f9]">
            {timeline.map((item) => (
              <div
                key={item.milestone}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4"
              >
                <p className="font-semibold text-[#0f172a]">{item.milestone}</p>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#475569]">{item.date}</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      item.status === "Open"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6.4 Guidelines */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#0f172a] p-6 text-white">
            <FileText className="h-6 w-6 text-[#60a5fa]" />
            <h3 className="mt-3 font-space-grotesk text-lg font-bold">Format &amp; Length</h3>
            <p className="mt-2 text-sm text-white/75">
              Abstracts: 250–400 words. Full papers: 4,000–7,000 words in PDF or DOCX (max 10 MB).
            </p>
          </div>
          <div className="rounded-2xl bg-[#0f172a] p-6 text-white">
            <FileText className="h-6 w-6 text-[#60a5fa]" />
            <h3 className="mt-3 font-space-grotesk text-lg font-bold">Citation Style</h3>
            <p className="mt-2 text-sm text-white/75">
              APA 7th Edition or IEEE citation format with clear figures, tables, and references.
            </p>
          </div>
          <div className="rounded-2xl bg-[#0f172a] p-6 text-white">
            <FileText className="h-6 w-6 text-[#60a5fa]" />
            <h3 className="mt-3 font-space-grotesk text-lg font-bold">Originality Policy</h3>
            <p className="mt-2 text-sm text-white/75">
              All manuscripts must be original work not under simultaneous review elsewhere.
            </p>
          </div>
        </section>

        {/* 6.2 Submission Form */}
        <section className="rounded-3xl bg-white p-6 sm:p-10 border border-[#e2e8f0] shadow-sm">
          <h2 className="font-space-grotesk text-2xl font-bold text-[#0f172a] uppercase mb-6">
            Submit Your Work
          </h2>

          {submittedId ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-4 font-space-grotesk text-2xl font-bold text-[#0f172a]">
                Submission Received!
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Your Submission ID is{" "}
                <span className="font-bold text-[#0f172a]">{submittedId}</span>. A confirmation email has been sent to{" "}
                <span className="font-semibold">{authorEmail}</span>.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/account"
                  className="rounded-full bg-[#2563eb] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1d4ed8]"
                >
                  Track in My Account
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="rounded-full border border-[#cbd5e1] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0f172a]"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                    Paper / Pitch Title *
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter manuscript title"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                    Submission Type *
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  >
                    <option>Abstract</option>
                    <option>Full Paper</option>
                    <option>Case Study</option>
                    <option>Pitch Deck</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                  Track / Discussion Topic *
                </label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                >
                  {tracks.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                  Abstract (max 400 words) *
                </label>
                <textarea
                  required
                  rows={5}
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                  placeholder="Provide a concise summary of objectives, methodology, and findings..."
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                    Keywords *
                  </label>
                  <input
                    required
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="e.g. Venture Capital, DeepTech, Spinouts"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                    Co-Authors (Name, Email, Affiliation)
                  </label>
                  <input
                    value={coAuthors}
                    onChange={(e) => setCoAuthors(e.target.value)}
                    placeholder="Optional comma-separated list"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                    Corresponding Author Name *
                  </label>
                  <input
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                    Corresponding Author Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={authorEmail}
                    onChange={(e) => setAuthorEmail(e.target.value)}
                    placeholder="author@university.edu"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                  Upload Manuscript (PDF or DOCX, max 10 MB) *
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[#cbd5e1] bg-[#f8fafc] px-6 py-6 text-sm text-[#475569] hover:border-[#2563eb]">
                  <Upload className="h-5 w-5 text-[#2563eb]" />
                  <span>{fileName || "Click to choose PDF or DOCX file"}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                  />
                </label>
              </div>

              <div className="space-y-3 text-sm text-[#475569]">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={originality}
                    onChange={(e) => setOriginality(e.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    I declare that this submission is original work and not published or under review elsewhere.
                  </span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1"
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/policies" className="text-[#2563eb] underline">
                      submission guidelines and privacy policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="rounded-full bg-[#2563eb] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                Submit Paper →
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
