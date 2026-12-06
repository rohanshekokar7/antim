import type { Metadata } from "next";
import FAQNextConfo from "@/components/forumx/FAQNextConfo";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${siteContent.brand.eventName}.`,
};

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-20">
      <div className="fixed inset-x-0 top-0 z-40 h-20 bg-[#0f172a]/95 backdrop-blur-md border-b border-white/10" aria-hidden />
      <FAQNextConfo />
    </main>
  );
}
