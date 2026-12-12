import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using Lordic Campus, a free software engineering learning platform by Lordic.",
};

export default function Terms() {
  return (
    <InfoPage
      eyebrow="Terms of use"
      title="Using Lordic Campus"
      intro="Lordic Campus is a free software engineering learning platform run by Lordic. By creating an account or using the study workspace, you agree to these terms."
      sections={[
        {
          heading: "What Lordic Campus is, and is not",
          body: (
            <p>Lordic Campus provides lessons, coding practice, projects, examination practice and a student community. It is not an accredited university and does not award degrees, certificates or independently verified grades. The curriculum is a proposed learning framework. Course codes, credit units, semester placements and compulsory or elective status must be confirmed with your own institution before you rely on them.</p>
          ),
        },
        {
          heading: "Your account",
          body: (
            <p>You need a confirmed email account to study, join the community and use cloud backup. Keep your password private and do not share your account. You are responsible for activity under your account. Tell us through <Link href="/help" className="underline">Help and support</Link> if you believe someone else is using it.</p>
          ),
        },
        {
          heading: "Acceptable use",
          body: (
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Be respectful in the community and peer review. No harassment, spam or impersonation.</li>
              <li>Never share credentials, private records, personal contact information or examination answers.</li>
              <li>Do your own assessed work. Practice material is for learning, not for submitting as someone else&apos;s work or copying into graded assessments where that is prohibited.</li>
              <li>Only run code you trust, and only test security techniques in environments you are authorised to use.</li>
              <li>Do not attempt to access other students&apos; data, disrupt the service or bypass account protections.</li>
            </ul>
          ),
        },
        {
          heading: "Your work and course content",
          body: (
            <p>Code, notes and project work you create remain yours. By posting in the community or sending work for peer review, you allow Lordic Campus to display it to the students those features are meant for. Course content is provided for your personal study. Do not resell it or present it as your own teaching material.</p>
          ),
        },
        {
          heading: "Availability and changes",
          body: (
            <p>Lordic Campus is provided as available, without a guarantee of uninterrupted service. Courses marked as outlines are not yet written, and no release date is promised for planned material. Features and content may change as the platform improves. Pricing is stated on the <Link href="/pricing" className="underline">pricing page</Link>; if that ever changes, it will be announced there before anything is charged.</p>
          ),
        },
        {
          heading: "Moderation and closure",
          body: (
            <p>Operators may remove community content and restrict accounts that break these terms, to protect other students. You can stop using Lordic Campus at any time, delete your local data and cloud backup, and request account deletion through <Link href="/help" className="underline">Help and support</Link>.</p>
          ),
        },
      ]}
    />
  );
}
