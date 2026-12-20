import React from "react";
import { LegalLayout } from "./LegalLayout";

interface TermsOfServiceProps {
  onBackToHome: () => void;
}

const termsSections = [
  { id: "intro", title: "1. Introduction & Acceptance" },
  { id: "services", title: "2. Services Provided" },
  { id: "eligibility", title: "3. Eligibility & Accounts (13+)" },
  { id: "ai-disclaimer", title: "4. Tid AI Disclaimer" },
  { id: "ugc", title: "5. User-Generated Content" },
  { id: "booknest-dmca", title: "6. Digital Library, Affiliates & Copyright" },
  { id: "chat-community", title: "7. Community Guidelines, Reporting & Blocking" },
  { id: "ip", title: "8. Intellectual Property" },
  { id: "restrictions", title: "9. Acceptable Use & Restrictions" },
  { id: "warranties", title: "10. Disclaimer of Warranties" },
  { id: "liability", title: "11. Limitation of Liability" },
  { id: "termination", title: "12. Termination & Account Deletion" },
  { id: "disputes", title: "13. Governing Law" },
  { id: "contact", title: "14. Contact Information" },
];

export function TermsOfService({ onBackToHome }: TermsOfServiceProps) {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle="The terms governing your access to and use of TidBit, our website, and our educational tools."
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
          Welcome to TidBit ("we", "our", or "us"). By downloading, installing, registering for, or using the TidBit Android app, website, or related educational features (the "Services"), you agree to be bound by these Terms &amp; Conditions and our Privacy Policy. If you do not agree, please stop using the Services and uninstall the app.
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
            <span><strong>Micro-Lesson Shorts Feed:</strong> Short-form educational content across science, math, humanities, and general knowledge.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Tid AI &amp; Voice Study Assistant:</strong> Interactive text and voice tutoring, explanations, flashcards, and quizzes.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>BookNest Digital Library:</strong> Digital reading, personal document imports, and audiobook narration.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Study Games &amp; Tools:</strong> Vocabulary and cognitive drills designed for focused daily practice.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Community Chat:</strong> Direct messaging and voice notes between connected learners.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 3. Eligibility */}
      <section id="eligibility" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          3. Eligibility &amp; Accounts (13+)
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You must be at least <strong>13 years old</strong> to create or use a TidBit account (or older where required by local law, unless a parent or guardian provides consent). Children under 13 are not permitted to register. If you are aged <strong>13–17</strong>, you should review these Terms with a parent or legal guardian and obtain their permission before using TidBit.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You are responsible for keeping your login credentials secure, providing an accurate date of birth for age-appropriate privacy protections, and notifying us promptly if you suspect unauthorized access to your account.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 4. Tid AI Disclaimer */}
      <section id="ai-disclaimer" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          4. Tid AI Disclaimer
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Tid AI responses and voice coaching are generated automatically to support studying and concept review. Because automated answers can occasionally contain mistakes or omissions, Tid AI should not be treated as legal, medical, financial, or official exam-authority advice. Always double-check critical facts against textbooks or qualified educators.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 5. UGC */}
      <section id="ugc" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          5. User-Generated Content
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You retain ownership of original educational reels, notes, and comments you create. When you post public content on TidBit, you grant us a non-exclusive, worldwide, royalty-free license to host, process, and display that content solely to operate the Services. You confirm that you have the necessary rights to any media or documents you upload.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 6. BookNest, Affiliates & Copyright */}
      <section id="booknest-dmca" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          6. Digital Library, Affiliates &amp; Copyright
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          BookNest provides access to curated reading metadata, open or public-domain literature, and documents you choose to import. Certain outbound bookstore links are Amazon affiliate links that may earn TidBit a small referral commission at no extra cost to you.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          If you believe any content on TidBit infringes your copyright, send a takedown notice with proof of ownership and the item details to{" "}
          <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 7. Community Guidelines */}
      <section id="chat-community" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          7. Community Guidelines, Reporting &amp; Blocking
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Harassment, bullying, hate speech, sexual exploitation or abuse, self-harm encouragement, spam, and illegal content are strictly prohibited across posts, comments, and direct messages. You can report content/users or block accounts directly inside the app. We may remove violating content and suspend or terminate offending accounts.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 8. Intellectual Property */}
      <section id="ip" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          8. Intellectual Property
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          The TidBit name, branding, interface design, software, and original compilations belong to TidBit and its licensors. Except where allowed by law, you may not copy, redistribute, or resell the Services without permission.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 9. Restrictions */}
      <section id="restrictions" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          9. Acceptable Use &amp; Restrictions
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You agree not to scrape data, automate abuse, bypass authentication or rate limits, attempt unauthorized access to backend systems, distribute malware, upload harmful or infringing files, or circumvent age-based privacy protections.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 10. Warranties */}
      <section id="warranties" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          10. Disclaimer of Warranties
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of uninterrupted availability, error-free operation, or specific academic or exam results.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 11. Liability */}
      <section id="liability" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          11. Limitation of Liability
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          To the maximum extent permitted by applicable law, TidBit and its developer shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Services.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 12. Termination */}
      <section id="termination" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          12. Termination &amp; Account Deletion
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          You may request account deletion anytime in <em>Settings &rarr; Delete Account</em>. Your account enters a <strong>30-day grace period</strong> so accidental requests can be cancelled by signing back in, after which your account and associated data are scheduled for permanent removal. We may also suspend or terminate accounts that violate these Terms.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 13. Governing Law */}
      <section id="disputes" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          13. Governing Law
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          These Terms are governed by the laws of India, without limiting any mandatory consumer or data-protection rights in your country of residence. Please contact us first so we can try to resolve any issue amicably.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 14. Contact */}
      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          14. Contact Information
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          For support, copyright notices, or questions regarding these Terms, contact us at:
        </p>
        <p className="text-xs sm:text-[13px] text-neutral-800 font-medium pt-1">
          Email:{" "}
          <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>
        </p>
      </section>
    </LegalLayout>
  );
}
