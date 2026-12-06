"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function GesRegistrationPage() {
  const [regId, setRegId] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [org, setOrg] = useState("");
  const [designation, setDesignation] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("India");
  const [partType, setPartType] = useState("Student");
  const [interests, setInterests] = useState<string[]>(["Keynote Session"]);
  const [referral, setReferral] = useState("Social Media");
  const [consent, setConsent] = useState(false);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegId(`GES-2027-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="fixed inset-x-0 top-0 z-40 h-28 bg-[#0f172a]/95 backdrop-blur-md border-b border-white/10" aria-hidden />
      <div className="mx-auto max-w-[820px] px-6 lg:px-10">
        <div className="mb-10">
          <Link href="/register" className="text-xs font-bold uppercase tracking-wider text-[#2563eb] hover:underline">
            ← All Registration Options
          </Link>
          <h1 className="mt-3 font-space-grotesk font-bold text-3xl sm:text-4xl text-[#0f172a] uppercase">
            GES 2027 Registration
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Standard single-page registration form (Free Admission).
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-[#e2e8f0] shadow-sm">
          {regId ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="mt-4 font-space-grotesk text-2xl font-bold text-[#0f172a]">
                You&apos;re Registered for GES 2027!
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Registration ID: <span className="font-bold text-[#0f172a]">{regId}</span>
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                A confirmation email has been sent to <span className="font-semibold">{email}</span>.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link
                  href="/account"
                  className="rounded-full bg-[#2563eb] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1d4ed8]"
                >
                  View in My Account
                </Link>
                <Link
                  href="/"
                  className="rounded-full border border-[#cbd5e1] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0f172a]"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Phone Number (with country code) *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Organisation / Institution *
                  </label>
                  <input
                    required
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Company or University"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Designation / Year of Study
                  </label>
                  <input
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Founder / 3rd Year"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    City
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  >
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Singapore</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Participation Type *
                  </label>
                  <select
                    value={partType}
                    onChange={(e) => setPartType(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  >
                    <option>Participant</option>
                    <option>Student</option>
                    <option>Speaker</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    How did you hear about GES?
                  </label>
                  <select
                    value={referral}
                    onChange={(e) => setReferral(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
                  >
                    <option>Social Media</option>
                    <option>Campus Ambassador</option>
                    <option>University / Department</option>
                    <option>Friend / Colleague</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                  Session Interest
                </label>
                <div className="flex flex-wrap gap-4 text-sm text-[#334155]">
                  {["Panel Discussion", "Keynote Session", "Workshop"].map((s) => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={interests.includes(s)}
                        onChange={() => toggleInterest(s)}
                      />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-sm text-[#475569] cursor-pointer pt-2">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1"
                />
                <span>
                  I consent to the{" "}
                  <Link href="/policies" className="text-[#2563eb] underline">
                    terms and privacy policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#2563eb] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                Complete GES Registration →
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
