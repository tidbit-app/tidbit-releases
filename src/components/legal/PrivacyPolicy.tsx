import React from "react";
import { LegalLayout } from "./LegalLayout";

interface PrivacyPolicyProps {
  onBackToHome: () => void;
}

const privacySections = [
  { id: "overview", title: "1. Privacy Commitment & Principles" },
  { id: "data-collection", title: "2. Information We Collect" },
  { id: "google-user-data", title: "3. Google Sign-In & OAuth Limited Use" },
  { id: "analytics", title: "4. Analytics & Crash Diagnostics" },
  { id: "permissions", title: "5. Device Permissions" },
  { id: "ai-voice-privacy", title: "6. Tid AI & Voice Processing" },
  { id: "local-storage", title: "7. Data Security & On-Device Storage" },
  { id: "messaging-security", title: "8. Community Chat & Direct Messaging" },
  { id: "third-parties", title: "9. Service Providers & Sub-Processors" },
  { id: "affiliate", title: "10. Outbound Book Links & Zero Ad Tracking" },
  { id: "children", title: "11. Students & Younger Users (13+)" },
  { id: "rights", title: "12. Your Privacy Rights & Controls" },
  { id: "retention", title: "13. Data Retention & Account Deletion" },
  { id: "updates", title: "14. Policy Updates" },
  { id: "contact", title: "15. Contact & Grievance Redressal" },
];

export function PrivacyPolicy({ onBackToHome }: PrivacyPolicyProps) {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How TidBit collects, uses, and protects your information across our distraction-free educational app and website."
      effectiveDate="Effective Date: 20th December, 2026"
      sections={privacySections}
      onBackToHome={onBackToHome}
    >
      {/* 1. Privacy Commitment */}
      <section id="overview" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          1. Privacy Commitment &amp; Principles
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit ("we", "our", or "us") is an independent educational platform built to help students learn without ads, algorithmic manipulation, or data brokerage. Our approach follows four principles:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Zero Advertising &amp; No Data Sales:</strong> We do not show third-party ads, use advertising identifiers, or sell, rent, or trade your personal information.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Built-In Protection for Teens (13–17):</strong> TidBit is designed for learners aged 13 and older. For users aged 13–17, optional usage analytics and behavioral tracking are kept off automatically.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Opt-In Analytics for Adults (18+):</strong> Usage analytics are disabled by default and only turned on if an adult user explicitly opts in.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Purpose-Bound Collection:</strong> We only process information needed to run your account, learning features, safety controls, and app reliability.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 2. Information We Collect */}
      <section id="data-collection" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          2. Information We Collect
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Depending on which features you choose to use, we may collect:
        </p>
        <ul className="space-y-2.5 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Account &amp; Profile Details:</strong> Email address, username, display name, bio, profile photo, date of birth (used to apply age-appropriate privacy protections), and optional gender. Passwords are securely hashed by our authentication provider and are never stored in plain text.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Learning Activity:</strong> Selected study topics, reading progress, bookmarks, highlights, quiz results, and daily streak history.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Content &amp; Support Submissions:</strong> Posts, reels, captions, comments, likes, follows, direct messages, and any bug/book issue reports you submit (including screenshots or images you choose to attach).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Device &amp; Session Security Information:</strong> Device model, operating system version, app version, language, approximate region, IP address, and sign-in timestamps used to protect accounts and detect unauthorized access.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>What We Do Not Collect:</strong> Continuous background GPS location, device contacts, SMS messages, call logs, or biometric identifiers.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 3. Google Sign-In */}
      <section id="google-user-data" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          3. Google Sign-In &amp; OAuth Limited Use
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          When you sign in with Google, we request only basic identity information (your verified email address, display name, and profile photo) solely to authenticate your account and create your TidBit profile.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-900 font-medium">
          TidBit's use and transfer of information received from Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-800"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. We never sell Google user data, never use it for advertising, and never use it to train generalized AI models.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 4. Analytics & Crash Diagnostics */}
      <section id="analytics" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          4. Analytics &amp; Crash Diagnostics
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit uses Google Firebase Analytics and Firebase Crashlytics to understand app reliability and improve learning features:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>No Ad Tracking for Anyone:</strong> All advertising and ad-personalization signals are permanently disabled for every user regardless of age.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Under-18 Users:</strong> Usage analytics remain strictly disabled by default and users under 18 are never asked to opt in.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Adult Users (18+):</strong> Adults may optionally opt in to anonymous usage analytics and can turn it on or off at any time in <em>Settings &rarr; Data &amp; Privacy</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Crash Reports:</strong> Diagnostic crash reports help us fix bugs quickly and can be toggled off independently in <em>Settings &rarr; Data &amp; Privacy</em>.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 5. Device Permissions */}
      <section id="permissions" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          5. Device Permissions
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit requests hardware permissions only when you actively use a feature that needs them:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Camera:</strong> Used only when you open the camera to capture photos or educational reels. Never accessed in the background.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Microphone:</strong> Used only when recording audio for reels, voice notes, voice memos, or speaking during a Tid AI voice call. During an active call, a visible foreground notification stays shown while you use other apps.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Notifications:</strong> Used for optional study reminders, upload statuses, active call alerts, and chat notifications. You can turn these off anytime in app or Android settings.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>App Updates (Beta Builds):</strong> Direct beta downloads may request permission to install updated app packages. Standard store distributions handle updates through the app store instead.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 6. Tid AI & Voice */}
      <section id="ai-voice-privacy" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          6. Tid AI &amp; Voice Processing
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          When you chat with Tid AI, start a voice study session, or listen to generated audiobook narration:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Text &amp; Image Questions:</strong> Requests are sent over encrypted HTTPS connections through our backend gateway to our AI model provider to generate explanations, flashcards, and quizzes. Please avoid entering sensitive personal details (such as passwords, ID numbers, or financial data) into AI prompts.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Live Voice &amp; Narration:</strong> During live voice coaching, microphone audio is streamed securely to our speech provider for real-time transcription and voice replies. Speech synthesis is also used for audiobook narration.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Optional Web References:</strong> When a question benefits from current public information, your search query (without your account profile) may be sent to our search provider.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 7. Data Security & On-Device Storage */}
      <section id="local-storage" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          7. Data Security &amp; On-Device Storage
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          All network communication between TidBit and our servers is encrypted using HTTPS/TLS. Sign-in credentials, drafts, study notes, and conversation histories stored on your device are protected using Android's system keystore encryption and isolated within Android's private app storage, excluded from automatic cloud backups and device transfers.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Server-side API credentials are never embedded in the app — requests requiring third-party services pass through authenticated backend gateways with strict database access controls so users can only access their own authorized data.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 8. Community Chat */}
      <section id="messaging-security" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          8. Community Chat &amp; Direct Messaging
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Direct messages and attachments between learners are delivered over encrypted HTTPS connections and stored on dedicated, access-controlled chat infrastructure separate from your main profile data. Each message is individually encrypted and signed to help protect against tampering and unauthorized access.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          To keep your message history available if you reinstall TidBit or sign in on a new device, your messaging key is securely backed up in encrypted form on our isolated chat server and restored automatically only after your account signs in. Because of this automatic recovery, TidBit direct messages operate with encrypted cloud-synced storage rather than zero-knowledge, device-only end-to-end encryption.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 9. Service Providers */}
      <section id="third-parties" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          9. Service Providers &amp; Sub-Processors
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          To operate TidBit reliably, we work with the following third-party providers strictly as needed to deliver app features:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Supabase:</strong> Authentication, database hosting, file storage, and backend API gateways (including direct messaging infrastructure).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Neon:</strong> Digital library catalog and reading metadata storage, accessed exclusively through our authenticated backend gateway.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Cloudinary:</strong> Media hosting, optimization, and delivery for images, videos, avatars, and uploaded report attachments.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Google &amp; Firebase:</strong> Google Sign-In, Firebase Analytics (ads permanently disabled, off by default for under-18 users), Firebase Crashlytics, and music search.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Mistral AI:</strong> AI study assistance and responses for Tid AI.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Deepgram:</strong> Real-time speech-to-text for voice calls and text-to-speech for audiobook narration.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Tavily:</strong> Optional web-search grounding for study questions.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Resend &amp; Brevo:</strong> Transactional support alerts (Resend) and website beta waitlist emails (Brevo).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>GitHub &amp; Vercel:</strong> Website hosting and beta app release distribution.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 10. Affiliate Links */}
      <section id="affiliate" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          10. Outbound Book Links &amp; Zero Ad Tracking
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Some outbound bookstore links in BookNest are Amazon affiliate links. If you choose to tap a link and purchase a book on Amazon, TidBit may earn a small referral commission at no additional cost to you. External websites are governed by their own privacy policies. Outside of those optional outbound links, TidBit runs zero in-app ads or cross-app trackers.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 11. Younger Users */}
      <section id="children" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          11. Students &amp; Younger Users (13+)
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit is intended strictly for users aged <strong>13 and older</strong>. We do not knowingly collect personal information from children under 13. If you believe someone under 13 has created an account, please email us at{" "}
          <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>{" "}
          and we will remove it promptly.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          For users aged <strong>13–17</strong> (including under India's Digital Personal Data Protection Act, 2023), usage analytics, behavioral profiling, and advertising signals remain strictly turned off automatically. In regions where parental consent is required by law (such as India or parts of the EEA/UK), users under the required age must have a parent or guardian's permission to use the app.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 12. Privacy Rights */}
      <section id="rights" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          12. Your Privacy Rights &amp; Controls
        </h2>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Access &amp; Export:</strong> Download a copy of your account data anytime via <em>Settings &rarr; Export My Data</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Update Your Info:</strong> Edit your profile details, bio, photo, and date of birth in <em>Edit Profile</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Manage Consent:</strong> Control Usage Analytics (18+ only) and Crash Diagnostics anytime in <em>Settings &rarr; Data &amp; Privacy</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Delete Your Account:</strong> Request deletion directly via <em>Settings &rarr; Delete Account</em>, or email{" "}
              <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Block &amp; Report:</strong> Block or report users directly inside chat conversations and profile menus.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 13. Retention & Deletion */}
      <section id="retention" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          13. Data Retention &amp; Account Deletion
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Your account information and learning content remain active while you use TidBit. Security and sign-in logs are retained for up to 90 days for account protection and fraud prevention. When you request account deletion, your account enters a <strong>30-day grace period</strong> so accidental requests can be cancelled by signing back in; after that period, your account and associated data are scheduled for permanent removal.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 14. Policy Updates */}
      <section id="updates" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          14. Policy Updates
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          We may update this Privacy Policy as TidBit grows or legal requirements change. Material updates will be reflected by the effective date above and communicated in the app or by email when appropriate.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 15. Contact */}
      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          15. Contact &amp; Grievance Redressal
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit is developed and maintained independently. For privacy requests, data export or deletion inquiries, or grievances, contact us directly:
        </p>
        <p className="text-xs sm:text-[13px] text-neutral-800 font-medium pt-1">
          Email:{" "}
          <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>
        </p>
      </section>
    </LegalLayout>
  );
}
