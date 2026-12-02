import type { Metadata } from "next";
import { notFound } from "next/navigation";

// The CV is not public. The page and the PDF downloads were taken down;
// the resume content stays in src/features/resume for when it is
// re-enabled behind an admin switch.
export const metadata: Metadata = {
  title: "Resume",
  robots: { index: false, follow: false },
};

export default function ResumePage() {
  notFound();
}
