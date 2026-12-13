import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { CATALOGUE_COUNTS } from "@/data/catalogue-counts";

export const metadata: Metadata = {
  title: "About",
  description: "Lordic Campus is a free software engineering learning platform by Lordic for students who want to learn by building real software.",
};

export default function About() {
  return (
    <InfoPage
      eyebrow="About Lordic Campus"
      title="Learn engineering by building real software"
      intro="Lordic Campus is a software engineering learning platform by Lordic, founded by Obadasa Kayode Benjamin. It is built for software engineering students who want guided lessons, browser coding practice and projects that connect theory to the software they will actually build."
      sections={[
        {
          heading: "Who it is for",
          body: (
            <>
              <p>Students working through a software engineering or computing programme, from 100 level foundations to 500 level professional practice and final-year project work. Beginners can start with computing fundamentals and a public sample lesson. Students further along can use the guided subjects, coding labs, examinations practice and project workshop to fill gaps and prepare evidence of their work.</p>
              <p>Lordic Campus is a learning platform, not an accredited university. It does not award degrees or certified grades. The curriculum map is a proposed framework: course codes, credit units, semester placements and compulsory or elective status must be confirmed against your own institution.</p>
            </>
          ),
        },
        {
          heading: "What is available now",
          body: (
            <>
              <p>{CATALOGUE_COUNTS.teachingSubjects} subjects have teaching content today: one full Computer Programming I course and {CATALOGUE_COUNTS.guidedSubjects} guided subjects, including the 100-level mathematics core, standalone HTML, CSS and JavaScript, website building and publishing, game development including Python games, advanced cybersecurity, Git and GitHub, backend APIs, React, and AI and machine learning basics, with lessons, worked examples, practice tasks, knowledge checks and verified Watch further videos where relevant. The wider catalogue shows the full {CATALOGUE_COUNTS.catalogueEntries}-entry programme outline, and every entry is labelled honestly as a full course, guided lessons or an outline that is not written yet.</p>
              <p>Inside a student account you also get Campus Code, a browser IDE for web projects, Python, JavaScript, SQL and TypeScript labs, classwork, assignments, timed examination practice, a study planner and progress records. You can read every course syllabus in the <Link href="/courses" className="underline">course library</Link> before creating an account.</p>
            </>
          ),
        },
        {
          heading: "The student community",
          body: (
            <p>The community is open to students with a Lordic Campus account. An account is only an email and password: Lordic does not verify email ownership and has not checked enrolment at any institution. Members can ask questions, share projects and join study discussions. Community guidelines apply, posts can be reported, and operators can moderate.</p>
          ),
        },
        {
          heading: "How your work is saved",
          body: (
            <p>Your workspace saves in your browser by default, so progress stays on the device you study on. If you create an account, you can also create a cloud backup and turn on automatic sync to continue across devices. Nothing is uploaded automatically: cloud backup only starts when you create one. The <Link href="/privacy" className="underline">privacy notice</Link> explains this in full.</p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>Questions, corrections and support requests go through <Link href="/help" className="underline">Help and support</Link>. Include the page you were on and what you expected to happen. Never include your password or private student records.</p>
          ),
        },
      ]}
    />
  );
}
