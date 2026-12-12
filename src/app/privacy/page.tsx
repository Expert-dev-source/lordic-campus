import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Lordic Campus handles your account, workspace, cloud backup, community posts and support messages.",
};

export default function Privacy() {
  return (
    <InfoPage
      eyebrow="Privacy notice"
      title="Your data, explained plainly"
      intro="Lordic Campus is run by Lordic. This notice explains what data the platform handles, where it is stored and the choices you control. It is readable without an account, before you share anything."
      sections={[
        {
          heading: "Work stored in your browser",
          body: (
            <>
              <p>By default your workspace, including progress, notes, answers and code drafts, is stored in your own browser on your device. Guest and student workspaces are kept separate. Local browser storage is not encrypted, so anyone with access to your browser profile could read it. On a shared or public device, export your work, clear local data in Settings and sign out when you finish.</p>
              <p>The app also caches pages and learning assets on your device so previously visited material can open offline. Clearing site data in your browser removes this cache and your local workspace.</p>
            </>
          ),
        },
        {
          heading: "Your account",
          body: (
            <p>Creating an account stores your email address, a hashed password record and a hashed recovery code record in the Lordic Campus database. Lordic does not send email and registration does not verify that the email address belongs to you. Your recovery code is shown once when you register and after each password change; we store only its hash and cannot show it again. Session cookies keep you signed in and are used only for authentication. We do not sell account data.</p>
          ),
        },
        {
          heading: "Cloud backup and sync",
          body: (
            <p>Nothing from your workspace is uploaded automatically. If you create a cloud backup, a copy of your workspace is stored in the Lordic Campus database under your account, and the server only returns it to your signed-in account. Automatic sync only runs after you turn it on, and conflicting changes pause sync instead of overwriting your work. You can restore or delete the cloud copy from the <Link href="/account" className="underline">student account</Link> page at any time. Deleting the cloud copy does not delete work stored in your browser.</p>
          ),
        },
        {
          heading: "Community, peer review and examinations",
          body: (
            <>
              <p>Community posts and replies are visible to other signed-in students. Do not post passwords, private records, personal contact details or examination answers. Reports and moderation records are kept so operators can act on abuse.</p>
              <p>Peer review requests are private between the two students involved. Recorded examination attempts and scores are stored under your account so results can be shown to you. These are practice records, not independently verified qualifications.</p>
            </>
          ),
        },
        {
          heading: "Study helper and support forms",
          body: (
            <>
              <p>The offline study helper answers from course content on your device. If the optional AI lecturer is enabled by the operator, the question you submit is sent to the configured AI provider; your workspace is not sent with it. Do not include credentials or personal data in questions.</p>
              <p>The Student Help form on the <Link href="/help" className="underline">help page</Link> is provided by <a href="https://widgetflow.co" className="underline">Widgetflow, lead capture widgets for websites</a>. Information you submit through that form, such as your name, email and message, is sent to that service so Lordic can read and reply to it.</p>
            </>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Export your workspace as a file from Settings</li>
              <li>Delete local data from Settings, or clear site data in your browser</li>
              <li>Delete your cloud backup from the student account page</li>
              <li>Block other students in peer review and report community posts</li>
              <li>Ask a privacy question, or request account deletion, through <Link href="/help" className="underline">Help and support</Link></li>
            </ul>
          ),
        },
      ]}
    />
  );
}
