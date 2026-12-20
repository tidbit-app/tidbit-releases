import React from "react";
import { LegalLayout } from "./LegalLayout";

interface PrivacyPolicyProps {
  onBackToHome: () => void;
}

const privacySections = [
  { id: "overview", title: "1. Privacy Commitment & Principles" },
  { id: "data-collection", title: "2. Information We Collect & Sources" },
  { id: "google-user-data", title: "3. Google API Services & OAuth Limited Use" },
  { id: "analytics", title: "4. Analytics, Crash Diagnostics & Consent Mode v2" },
  { id: "permissions", title: "5. Device Permissions" },
  { id: "ai-voice-privacy", title: "6. Bud AI, Voice Streaming & Web Search" },
  { id: "local-storage", title: "7. Local Storage & Encryption Status" },
  { id: "messaging-security", title: "8. Community Chat & Messaging Architecture" },
  { id: "third-parties", title: "9. Infrastructure & Sub-Processors" },
  { id: "affiliate", title: "10. Affiliate Links & Zero Ad Tracking" },
  { id: "children", title: "11. Students & Children's Privacy (13+ / DPDP / GDPR)" },
  { id: "rights", title: "12. Your Privacy Rights & Data Controls" },
  { id: "retention", title: "13. Data Retention & Account Deletion" },
  { id: "security", title: "14. Security Safeguards" },
  { id: "updates", title: "15. Policy Revisions" },
  { id: "contact", title: "16. Contact & Grievance Officer" },
];

export function PrivacyPolicy({ onBackToHome }: PrivacyPolicyProps) {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="An accurate, plain-language explanation of what TidBit collects, which services process it, and how your choices are enforced across our 13+ educational ecosystem."
      effectiveDate="Effective Date: 20th December, 2026"
      sections={privacySections}
      onBackToHome={onBackToHome}
    >
      {/* 1. Privacy Commitment */}
      <section id="overview" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          1. Privacy Commitment & Principles
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          At TidBit, operated by <strong>[Legal Entity Name — fill before public launch]</strong> ("TidBit", "we", "our", or "us"), we build focused educational tools without commercial advertising networks or data brokers. Our privacy architecture follows four core principles:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Zero Advertising & No Data Sales:</strong> TidBit contains no third-party ad networks, no ad personalization, and no data-broker SDKs. We never sell, rent, or trade your personal data.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Strict Under-18 Protection:</strong> TidBit is designed for students aged <strong>13 and older</strong>. For learners aged 13–17, usage analytics and behavioral tracking are kept strictly OFF automatically in accordance with Section 9(3) of India's Digital Personal Data Protection (DPDP) Act, 2023.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Opt-In Analytics for Adults (18+):</strong> Optional Firebase usage analytics are disabled by default and only enabled if an adult user explicitly opts in.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Transparency First:</strong> Every external service, device permission, and affiliate link used by the app is disclosed below.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 2. Information We Collect */}
      <section id="data-collection" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          2. Information We Collect & Sources
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Depending on which features you use, we collect and process:
        </p>
        <ul className="space-y-2.5 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Account Identity & Profile Data:</strong> Unique user ID (UUID), email address, username, display name, bio, avatar image, date of birth (used for age-tier privacy enforcement and age-appropriate experience), and optional gender. Passwords are handled directly by Supabase Auth using salted hashes and are never stored in plaintext.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Learning Preferences & Activity:</strong> Selected study topics, reading progress, bookmarks, highlights, quiz scores, streak history, and saved content.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>User-Generated Content & Reports:</strong> Reels, images, captions, comments, likes, follows, direct chat messages/attachments, and issue reports (including optional screenshots or gallery images you attach when submitting a bug/book report).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Device, Network & Session Security Data:</strong> Device manufacturer, model, Android version, app version, locale, IP address / approximate region, and authentication timestamps stored in our session table to help detect unauthorized logins and protect accounts.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Crash & Diagnostics Data:</strong> Stack traces, device/OS metadata, and sanitized non-fatal error context collected via Firebase Crashlytics (which you can disable in <em>Settings &rarr; Data &amp; Privacy</em>).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>What We Do NOT Collect:</strong> Continuous background GPS location, device contacts, SMS messages, call logs, or biometric identifiers.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 3. Google OAuth */}
      <section id="google-user-data" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          3. Google API Services & OAuth Limited Use
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          When you sign in with <strong>Google Sign-In</strong> (Android Credential Manager / OAuth 2.0), we request only basic identity scopes (<code>openid</code>, <code>userinfo.email</code>, and <code>userinfo.profile</code>) strictly to authenticate your account and populate your profile name and avatar.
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
          , including the Limited Use requirements. We never sell Google user data, never use it for advertising or retargeting, and never use it to train generalized AI/ML models.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 4. Analytics & Consent Mode v2 */}
      <section id="analytics" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          4. Analytics, Crash Diagnostics & Consent Mode v2
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit integrates <strong>Google Firebase Analytics</strong> and <strong>Firebase Crashlytics</strong> with strict default-off controls configured at the Android manifest level (all consent signals default to <code>DENIED</code>):
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Advertising Signals Permanently Denied:</strong> <code>AD_STORAGE</code>, <code>AD_USER_DATA</code>, and <code>AD_PERSONALIZATION</code> are permanently set to <code>DENIED</code> for all users regardless of age.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Under-18 & Unknown Age Users:</strong> <code>ANALYTICS_STORAGE</code> remains strictly <code>DENIED</code>, analytics collection is disabled, and any cached analytics identifier is reset. Users under 18 are never prompted to opt in.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Adult Users (18+):</strong> Adults receive an optional consent prompt for anonymous usage analytics (<code>ANALYTICS_STORAGE</code> only) and can turn it off or withdraw consent anytime in <em>Settings &rarr; Data &amp; Privacy</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Crash Diagnostics:</strong> Crashlytics reports can be turned on or off independently in <em>Settings &rarr; Data &amp; Privacy</em>.</span>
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
          The Android application requests the following sensitive permissions strictly when needed for user-initiated features:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Camera (<code>android.permission.CAMERA</code>):</strong> Only when you open the Creator Studio or in-chat camera to capture photo/video content. Never used in the background.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Microphone (<code>android.permission.RECORD_AUDIO</code>):</strong> Only when recording video reels with audio, sending chat voice notes, recording voice memos, or speaking during Bud Voice Mode / TidCall sessions.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Microphone Foreground Service (<code>android.permission.FOREGROUND_SERVICE_MICROPHONE</code>):</strong> Used to keep an active, user-initiated live voice study call (TidCall) running cleanly with a visible ongoing notification while you switch screens.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Notifications (<code>android.permission.POST_NOTIFICATIONS</code>):</strong> Used for optional study reminders, upload statuses, active call notifications, and chat alerts.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Install Packages (<code>android.permission.REQUEST_INSTALL_PACKAGES</code>):</strong> Used solely in direct sideloaded beta builds to support optional in-app APK update testing. This permission is not required for standard Google Play distribution and will be removed from Google Play builds.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 6. AI, Voice & Web Search */}
      <section id="ai-voice-privacy" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          6. Bud AI, Voice Streaming & Web Search
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          When you interact with Bud AI Tutor, TidCall / Bud Voice Mode, or neural audiobook narration:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Text &amp; Image Prompts (Mistral AI):</strong> Authenticated requests are routed over HTTPS/TLS through our Supabase Edge Functions gateway to Mistral AI for generating explanations, quizzes, and summaries. Please avoid sharing sensitive personal details (passwords, government IDs, health records) inside AI prompts.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Microphone Audio &amp; Narration (Deepgram):</strong> During live voice coaching (Bud Voice Mode / TidCall), your microphone audio is streamed over TLS via our gateway to Deepgram for real-time speech-to-text and text-to-speech playback. Deepgram is also used to synthesize audiobook narration audio.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Optional Web Grounding (Tavily):</strong> When a study question requires up-to-date public web references, your search query (not your account profile) may be sent to Tavily via our Edge Function gateway.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Data Retention &amp; Training:</strong> Processing by third-party AI and voice providers is also governed by each provider's API data-processing terms. We instruct API calls not to retain private prompts for model training where provider tiers support it; however, third-party operational logs may apply for abuse prevention.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 7. Local Storage */}
      <section id="local-storage" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          7. Local Storage &amp; Encryption Status
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Authentication tokens, sensitive drafts, local study notes (<code>yaad_glass_notes.json</code>), AI chat/call history stores (<code>tid_chat_history.json</code>, <code>tid_call_history.json</code>), and peer chat key pins are encrypted on device using the Android Keystore (AES-256-GCM) with atomic writes, and fail closed if the keystore is unavailable.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Other local app artifacts — including downloaded books, cached audio, and journal entries (<code>journal_data_v1</code>) — remain inside Android's private app sandbox (isolated from other apps) and are excluded from Android Auto Backup and device-to-device transfer via our backup extraction rules.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 8. Community Chat */}
      <section id="messaging-security" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          8. Community Chat &amp; Messaging Architecture
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Direct messaging is hosted on a dedicated <strong>Supabase Project B</strong> PostgreSQL backend (not Google Cloud Firestore), isolated behind authenticated Edge Functions with per-user Row Level Security and device limits. Messages are encrypted in transit over TLS and wrapped in an authenticated cryptographic envelope with Trust-On-First-Use (TOFU) peer signing-key pinning stored encrypted on your device. Full Double Ratchet forward secrecy and a user-facing QR safety-number screen remain on our roadmap.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 9. Sub-Processors */}
      <section id="third-parties" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          9. Infrastructure &amp; Sub-Processors
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          We rely on the following service providers to operate TidBit:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Supabase Inc. (Project A — Core Platform):</strong> User authentication, primary PostgreSQL database with RLS, Storage buckets, and serverless Edge Functions.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Supabase Inc. (Project B — Messaging):</strong> Dedicated database and Edge Functions for direct community chat delivery and inbox routing.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Neon Inc.:</strong> Serverless PostgreSQL storing the BookNest digital library catalog and reading metadata, accessed solely via our authenticated Supabase Edge Function proxy.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Cloudinary Ltd.:</strong> Signed media uploads, optimization, and CDN delivery for videos, images, avatars, and uploaded report screenshots.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Google LLC &amp; Firebase:</strong> Google Sign-In (Credential Manager), Firebase Analytics (Consent Mode v2, ads permanently denied, OFF for under-18), Firebase Crashlytics (toggleable), and YouTube Data API (in-app music search via Edge Function).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Mistral AI:</strong> LLM inference for the Bud AI Study Assistant via our Edge Function gateway.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Deepgram Inc.:</strong> Neural speech-to-text for live voice coaching and text-to-speech narration for BookNest audiobooks.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Tavily:</strong> Optional web-search grounding for Bud AI study answers.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Resend:</strong> Transactional and admin action/report notification emails triggered by Edge Functions.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Brevo:</strong> Website beta waitlist contact management and signup confirmation emails (landing page only).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>GitHub Inc. (GitHub Releases):</strong> Hosting downloadable beta APK releases and checksums.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 10. Affiliate Links */}
      <section id="affiliate" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          10. Affiliate Links &amp; Zero Ad Tracking
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Certain external bookstore links inside BookNest include an Amazon Associates affiliate tag (<code>tag=tidbit-20</code>). If you tap one of these links and choose to purchase a physical or digital book on Amazon, TidBit may earn a small referral commission at no extra cost to you. External sites are governed by their own privacy policies.
        </p>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Aside from those explicitly outbound bookstore links, TidBit runs zero in-app ads, zero cross-app trackers, and zero retargeting pixels.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 11. Children's Privacy */}
      <section id="children" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          11. Students &amp; Children's Privacy (13+ / DPDP / GDPR)
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          TidBit is intended strictly for learners aged <strong>13 and older</strong>. We do not knowingly collect personal data from children under 13. Accounts determined to belong to someone under 13 are blocked from telemetry and subject to prompt deletion upon verification.
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>India (DPDP Act, 2023 &amp; 2025 Rules):</strong> Indian law defines anyone under 18 as a child. In compliance with Section 9(3), TidBit automatically disables usage analytics, behavioral monitoring, and all advertising signals for every user aged 13–17 (and users whose age tier is unknown). Prior to full enforcement on May 13, 2027, we are rolling out verifiable parental/guardian consent (Rule 10, e.g., DigiLocker-compatible verification) for Indian users under 18.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>EEA / UK (GDPR):</strong> Where member-state age of digital consent exceeds 13 (up to 16), parental authorization is required. Usage analytics require prior opt-in consent and are never enabled by default.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 12. Your Rights */}
      <section id="rights" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          12. Your Privacy Rights &amp; Data Controls
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          Subject to applicable law (India DPDP Act, GDPR, CCPA/CPRA), you may exercise the following rights:
        </p>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Access &amp; Portability:</strong> Export a machine-readable JSON copy of your profile, posts, comments, follows, saved items, and session metadata via <em>Settings &rarr; Export My Data</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Rectification:</strong> Update your display name, username, bio, avatar, and date of birth via <em>Edit Profile</em>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Withdraw Consent:</strong> Toggle Usage Analytics (18+ only) and Crash Diagnostics anytime in <em>Settings &rarr; Data &amp; Privacy</em>, or adjust notification/privacy settings.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Erasure / Deletion:</strong> Request deletion in-app via <em>Settings &rarr; Delete Account</em>, or submit a web deletion request by emailing our privacy contact listed below (dedicated web deletion page placeholder: <code>[https://your-domain.example/delete-account]</code>).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Blocking &amp; Reporting:</strong> Block or report users directly inside community chat or user profiles.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 13. Retention */}
      <section id="retention" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          13. Data Retention &amp; Account Deletion
        </h2>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Account &amp; Learning Content:</strong> Retained while your account remains active or until deleted by you.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Device Session &amp; IP Logs:</strong> Retained for up to 90 days for account-security auditing and intrusion prevention, subject to scheduled retention cleanup jobs.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Deletion Grace Period:</strong> When you initiate account deletion, your request is recorded with a <strong>30-day grace period</strong> so accidental requests can be cancelled by signing back in. After 30 days, account records, media objects, and authentication identities are scheduled for permanent purge (we also honour manual accelerated deletion requests via our privacy contact).</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 14. Security Safeguards */}
      <section id="security" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          14. Security Safeguards
        </h2>
        <ul className="space-y-2 text-xs sm:text-[13px] text-neutral-700">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Authenticated Edge Gateways:</strong> Third-party database, AI, voice, search, music, and media-signing secrets live server-side in Supabase Edge Function secrets — never shipped inside the Android APK.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Database Access Controls:</strong> PostgreSQL Row Level Security (RLS), column-protection triggers, and least-privilege RPCs restrict users strictly to authorized records.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
            <span><strong>Transport &amp; Release Hardening:</strong> All API traffic uses HTTPS/TLS. Production Android builds strip debug HTTP/request loggers and exclude sensitive local files from device backups.</span>
          </li>
        </ul>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 15. Policy Revisions */}
      <section id="updates" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          15. Policy Revisions
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          We may update this Privacy Policy as features evolve or legal requirements change. Material updates will be communicated in-app or by email before taking effect, with the revised effective date shown at the top of this page.
        </p>
      </section>

      <hr className="border-neutral-200/80 my-6" />

      {/* 16. Contact & Grievance Officer */}
      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-neutral-900 font-display">
          16. Contact &amp; Grievance Officer
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          For privacy requests, Data Subject Access Requests (DSAR), deletion requests, or DPDP grievance redressal:
        </p>
        <div className="rounded-lg bg-neutral-50 border border-neutral-200/80 p-3.5 space-y-1 text-xs sm:text-[13px] text-neutral-800">
          <p><strong>Data Fiduciary / Legal Entity:</strong> [Legal Entity Name — fill before public launch]</p>
          <p><strong>Grievance Officer (India DPDP Act):</strong> [Grievance Officer Full Name — fill before public launch]</p>
          <p><strong>Address:</strong> [Registered Business / Postal Address — fill before public launch]</p>
          <p>
            <strong>Dedicated Privacy Email:</strong> [privacy@your-domain.example] (Current beta contact:{" "}
            <a href="mailto:connect.tidbit@gmail.com" className="underline hover:text-black">connect.tidbit@gmail.com</a>)
          </p>
        </div>
      </section>
    </LegalLayout>
  );
}
