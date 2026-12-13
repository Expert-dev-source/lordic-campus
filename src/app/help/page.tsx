import type { Metadata } from "next";
import Link from "next/link";
import WidgetflowPromo from "@/components/WidgetflowPromo";

export const metadata: Metadata = {
  title: "Help and support",
  description: "Answers about Lordic Campus accounts, courses, saving work, passwords and contacting support.",
};

const FAQS: [string, string][] = [
  ["Is Lordic Campus free?", "Yes. Lordic Campus is currently free to use, with no card and no subscription. The pricing page explains what free includes."],
  ["How do I access courses?", "Browse the course library and read any syllabus without an account. To open lessons and practice, create a free account with an email and password. You are signed in straight away."],
  ["What does full course, guided lessons and outline mean?", "A full course has lessons, exercises, classwork and examination practice. Guided lessons cover every module with teaching, practice and knowledge checks, but are not independently graded. An outline shows the planned modules only; its lessons are not written yet."],
  ["Where do I practise coding?", "Open Campus Code for HTML, CSS and JavaScript projects, or Coding labs for guided Python, JavaScript, SQL and TypeScript exercises. Code runs in your browser, not on a server."],
  ["How do I save my work?", "Your workspace saves in your browser on this device by default. To continue on another device, create a cloud backup on the student account page and turn on automatic sync. Nothing uploads until you create that backup."],
  ["I changed devices and my progress is missing. Why?", "Progress lives in the browser where you studied unless cloud backup was on. Sign in on the new device and restore your cloud copy from the student account page. If you never created a backup, export your workspace from Settings on the old device and import it on the new one."],
  ["What if I forgot my password?", "Open the student account page, choose Forgot password, and enter your email, the recovery code shown once when you created your account, and a new password. Lordic Campus does not send email, so there is no reset link. Keep the code somewhere safe and private. If you created your account on 13 December 2026 before about 1:36am WAT, a bug meant your code was never shown. That was our fault. Contact Student Help below with the email you registered with and roughly when, never your password, and an operator will reset the account and give you a one-time temporary password privately."],
  ["I created an account but cannot sign in.", "Check you are using the same email address and password you registered with, type the password yourself instead of trusting autofill, and use Show password to check for typos. There is no confirmation step and no email is sent. Accounts made before the current sign-in system do not carry over, so register fresh if yours is older. If you forgot your password, use Forgot password with your recovery code. Accounts created on 13 December 2026 before about 1:36am WAT never saw their code because of our bug, so contact Student Help for an operator reset instead of guessing."],
  ["What does verified student mean?", "It means the person has a Lordic Campus account with an email and password. Lordic does not check enrolment at any institution and does not verify that the email address belongs to them, so treat community posts accordingly."],
  ["Is Lordic Campus a university?", "No. It is a learning platform by Lordic. It does not award degrees or certified grades, and course codes, credit units and semester placements must be confirmed with your own institution."],
  ["How do I delete my data?", "Delete local data in Settings, delete your cloud backup on the student account page, and request account deletion through Student Help below. The privacy notice explains each option."],
  ["I use a shared computer. What should I do?", "Local storage is not encrypted. Export your work, clear local student data in Settings and sign out before leaving a shared or public device."],
];

export default function Help() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">Student services</p>
        <h1 className="h1 mt-2">Help and support</h1>
        <p className="muted mt-2">Find an answer below, or send a question using the Student Help button on this page.</p>
      </header>
      <section className="card">
        <h2 className="h2">Common questions</h2>
        {FAQS.map(([q, a]) => (
          <details key={q} className="border-b py-3 last:border-0">
            <summary className="cursor-pointer text-sm font-semibold">{q}</summary>
            <p className="mt-2 text-sm leading-6">{a}</p>
          </details>
        ))}
      </section>
      <section className="card">
        <h2 className="h2">Contact support</h2>
        <p className="mt-2 text-sm leading-6">
          Use the Student Help button on this page to describe your issue. Include the page you were on, what you expected to happen and what happened instead. Never include passwords, tokens or private student records.
        </p>
        <p className="mt-2 text-sm leading-6">
          Support is read by the Lordic team. There is no guaranteed response time yet, so include a working email address in the form if you need a reply. If the form does not load, try reloading this page; account problems can also be checked on the account page, and course questions may already be answered in the syllabus.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link className="btn" href="/getting-started">Getting started</Link>
          <Link className="btn" href="/account">Student account</Link>
          <Link className="btn" href="/courses">Course library</Link>
        </div>
      </section>
      <WidgetflowPromo />
      <p className="muted">
        The Student Help form is provided by <a href="https://widgetflow.co" className="underline">Widgetflow, lead capture widgets for websites</a>. Information you submit through it is sent to that service so Lordic can read and reply. See the <Link href="/privacy" className="underline">privacy notice</Link>.
      </p>
    </div>
  );
}
