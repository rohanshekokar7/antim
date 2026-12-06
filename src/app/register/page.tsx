import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Register",
  description: "Choose between GES Registration and Research Conference Registration.",
};

export default function RegisterChoicePage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="fixed inset-x-0 top-0 z-40 h-28 bg-[#0f172a]/95 backdrop-blur-md border-b border-white/10" aria-hidden />
      <div className="mx-auto max-w-[1060px] px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Registration
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight">
            Choose Your Registration
          </h1>
          <p className="mt-3 text-[#475569] max-w-xl mx-auto">
            Select whether you are registering as a GES Summit participant or as a Research Conference delegate/presenter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col justify-between rounded-3xl bg-white p-8 border border-[#e2e8f0] shadow-sm">
            <div>
              <span className="inline-block rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2563eb]">
                Single-Page Form
              </span>
              <h2 className="mt-4 font-space-grotesk text-2xl font-bold text-[#0f172a]">
                GES Registration
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                For founders, students, investors, and guests attending keynotes, competitions, and networking sessions.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#334155]">
                {[
                  "Free admission (no payment step)",
                  "Access to Keynotes, Panel Discussions & Workshops",
                  "Entry to Intern Carnival & Product Expo",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563eb] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/register/ges"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#0f172a] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#2563eb]"
            >
              Start GES Registration <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-[#0f172a] p-8 text-white shadow-xl">
            <div>
              <span className="inline-block rounded-full bg-[#2563eb] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Two-Step Form With Payment
              </span>
              <h2 className="mt-4 font-space-grotesk text-2xl font-bold text-white">
                Conference Registration
              </h2>
              <p className="mt-2 text-sm text-white/75">
                For paper presenters, academic scholars, delegates, and accompanying guests.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                {[
                  "Early bird pricing active until 10 Jan 2027",
                  "Live fee & accommodation calculator",
                  "Instant registration ID & downloadable receipt",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#60a5fa] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/register/conference"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
            >
              Start Conference Registration <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
