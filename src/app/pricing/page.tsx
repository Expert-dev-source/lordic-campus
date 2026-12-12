import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Lordic Campus is currently free to use. No card, no subscription and no paid plan is required to study.",
};

export default function Pricing() {
  return (
    <InfoPage
      eyebrow="Pricing"
      title="Free to use"
      intro="Lordic Campus is currently free. There is no card to enter, no subscription to start and no paid plan standing between you and the courses."
      sections={[
        {
          heading: "What free includes",
          body: (
            <ul className="list-disc space-y-1.5 pl-5">
              <li>The full course catalogue and every course syllabus, readable without an account</li>
              <li>The public sample lesson</li>
              <li>A student account with the full lesson workspace, Campus Code IDE and coding labs</li>
              <li>Classwork, assignments, examination practice, projects and progress records</li>
              <li>The student community for account holders</li>
              <li>Optional cloud backup and automatic sync across your devices</li>
            </ul>
          ),
        },
        {
          heading: "Why an account is still needed to study",
          body: (
            <p>Browsing is open to everyone. Studying needs a free account so your progress, notes, code drafts and community access belong to you and can be backed up. Creating an account only asks for an email address and a password, and you are signed in straight away. No email is sent. You are shown a recovery code once to save for password resets.</p>
          ),
        },
        {
          heading: "If pricing ever changes",
          body: (
            <p>If paid plans are introduced in future, this page will say so plainly before anything is charged. Nothing on Lordic Campus will ask for payment details without that change being announced here first. Questions about pricing can go through <Link href="/help" className="underline">Help and support</Link>.</p>
          ),
        },
      ]}
    />
  );
}
