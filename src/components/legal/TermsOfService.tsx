import React from "react";
import { LegalLayout } from "./LegalLayout";

interface TermsOfServiceProps {
  onBackToHome: () => void;
}

const termsSections = [
  { id: "intro", title: "1. Introduction & Acceptance" },
  { id: "services", title: "2. Services Provided" },
  { id: "eligibility", title: "3. Eligibility, Students (13+) & Accounts" },
  { id: "bud-disclaimer", title: "4. Bud AI & Voice Tutor Disclaimer" },
  { id: "ugc", title: "5. User-Generated Content & Licensing" },
  { id: "booknest-dmca", title: "6. Digital Library, Affiliates & Copyright" },
  { id: "chat-community", title: "7. Community Guidelines, Reporting & Blocking" },
  { id: "ip", title: "8. Intellectual Property Rights" },
  { id: "restrictions", title: "9. Restrictions on Use & Acceptable Use" },
  { id: "warranties", title: "10. Disclaimer of Warranties" },
  { id: "liability", title: "11. Limitation of Liability" },
  { id: "termination", title: "12. Termination & Account Deletion" },
  { id: "disputes", title: "13. Governing Law & Grievance Redressal" },
  { id: "contact", title: "14. Contact Information" },
];

export function TermsOfService({ onBackToHome }: TermsOfServiceProps) {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle="The terms governing your access to and use of TidBit applications, websites, and educational tools."
      effectiveDate="Effective Date: 20th December, 2026"
      sections={termsSections}
      onBackToHome={onBackToHome}
    >
      {/* 1. Introduction */}
      <section id="intro" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          1. Introduction &amp; Acceptance
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Welcome to TidBit, operated by <strong>[Legal Entity Name — fill before public launch]</strong> ("TidBit", "we", "our", or "us"). By downloading, installing, registering for, or using the TidBit Android application, website, APIs, or related services (the "Services"), you agree to these Terms &amp; Conditions ("Terms") and our Privacy Policy.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          If you do not agree with these Terms, please do not use the Services and uninstall the application.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 2. Services Provided */}
      <section id="services" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          2. Services Provided
        </h2>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Micro-Lesson Shorts Feed:</strong> Bite-sized educational videos and study content across STEM, humanities, and general knowledge.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Bud AI &amp; Voice Study Assistant:</strong> Interactive text and voice AI tutoring, quizzes, concept explanations, and optional web-grounded references.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>BookNest Digital Library:</strong> Digital PDF reader, user-imported documents, and neural audiobook narration.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Educational Apps &amp; Games Hub:</strong> Vocabulary and cognitive micro-drills including Spelling Bee, Wordle, Strands, and Speed Math.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Community Chat:</strong> Direct peer messaging and voice notes between connected learners.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 3. Eligibility */}
      <section id="eligibility" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          3. Eligibility, Students (13+) &amp; Accounts
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You must be at least <strong>13 years old</strong> to create or use a TidBit account (or older where required by local law, such as 16 in certain EEA member states unless parental consent is provided). Children under 13 are not permitted to register.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          If you are aged <strong>13–17</strong>, you must review these Terms with a parent or legal guardian and obtain their permission before using TidBit. In accordance with India's DPDP Act, 2023, analytics and behavioral tracking remain disabled automatically for under-18 users.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You are responsible for safeguarding your login credentials, providing accurate date-of-birth information for age-appropriate protections, and notifying us promptly of unauthorized account access.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 4. Bud AI Disclaimer */}
      <section id="bud-disclaimer" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          4. Bud AI &amp; Voice Tutor Disclaimer
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Bud AI and voice study responses are generated automatically using third-party AI and speech models (Mistral AI, Deepgram, and optional Tavily web search). AI outputs may occasionally contain inaccuracies or omissions. They do not constitute legal, medical, financial, or certified exam-authority advice — always verify critical facts against authoritative textbooks or educators.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 5. UGC */}
      <section id="ugc" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          5. User-Generated Content &amp; Licensing
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You retain ownership of original educational reels, notes, and comments you create. By posting public content on TidBit, you grant us a non-exclusive, worldwide, royalty-free license to host, transcode, store, and display that content solely to operate and improve the Services. You represent that you have all necessary rights to any PDF, image, audio, or video you upload.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 6. BookNest, Affiliates & Copyright */}
      <section id="booknest-dmca" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          6. Digital Library, Affiliates &amp; Copyright
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          BookNest hosts catalog metadata, public-domain or open-access works, and user-imported local PDFs. Some outbound bookstore purchase links include an Amazon Associates affiliate tag (<code>tag=tidbit-20</code>), which may earn TidBit a small commission at no extra cost to you.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          To submit a copyright or DMCA takedown notice, email our designated contact at{" "}
          <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>{" "}
          (or <code>[legal@your-domain.example]</code>) with proof of ownership, the specific item or URL, and your contact details.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 7. Community Guidelines */}
      <section id="chat-community" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          7. Community Guidelines, Reporting &amp; Blocking
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit enforces zero tolerance for harassment, bullying, hate speech, sexual exploitation or abuse, self-harm encouragement, spam, or illegal content in public posts, comments, or direct chat. You may report abusive accounts/content or block users directly from chat conversations and user profiles. We reserve the right to remove offending content and suspend or terminate violating accounts.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 8. Intellectual Property */}
      <section id="ip" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          8. Intellectual Property Rights
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          The TidBit name, logo, visual design system, software code, and original compilations remain the intellectual property of TidBit and its licensors. Except as permitted by law, you may not copy, resell, or redistribute the Services without written permission.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 9. Restrictions & AUP */}
      <section id="restrictions" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          9. Restrictions on Use &amp; Acceptable Use
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You agree not to scrape, automate abuse, circumvent authentication/rate limits, probe databases or APIs without authorization, distribute malware, upload infringing or harmful material, or attempt to bypass age-tier protections.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 10. Warranties */}
      <section id="warranties" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          10. Disclaimer of Warranties
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          During beta and general availability, the Services are provided "AS IS" and "AS AVAILABLE" without express or implied warranties, including uninterrupted uptime, error-free software, or exam outcomes.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 11. Liability */}
      <section id="liability" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          11. Limitation of Liability
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          To the maximum extent permitted by applicable law, TidBit and its contributors shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Services.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 12. Termination */}
      <section id="termination" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          12. Termination &amp; Account Deletion
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You may request account deletion anytime via <em>Settings &rarr; Delete Account</em>. Deletion requests enter a <strong>30-day grace period</strong> so accidental requests can be cancelled by signing back in; after 30 days, account records, media blobs, and authentication identities are scheduled for permanent purge. We may also suspend or terminate accounts that violate these Terms or pose a safety/security risk.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 13. Governing Law */}
      <section id="disputes" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          13. Governing Law &amp; Grievance Redressal
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          These Terms are governed by the laws of <strong>[Jurisdiction / Country &amp; State — e.g., India, courts at City — fill before public launch]</strong>, without limiting mandatory consumer or data-protection rights in your country of residence. Disputes should first be raised informally with our support/grievance contact so we can resolve them in good faith.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 14. Contact */}
      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          14. Contact Information
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Legal inquiries, copyright notices, or beta support requests may be directed to:
        </p>
        <p className="text-xs sm:text-[13px] text-neutral-800 font-medium pt-1">
          [legal@your-domain.example] (Current beta contact:{" "}
          <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>)
        </p>
      </section>
    </LegalLayout>
  );
}
