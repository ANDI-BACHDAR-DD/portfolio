import type { Metadata } from "next";
import { CvSheet } from "@/components/cv-sheet";
import { cv } from "@/content/cv";

const { title, description } = cv.en.page;
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/cv", languages: { en: "/cv", id: "/cv/id" } },
  openGraph: { title, description, url: "/cv" },
};

export default function EnglishCv() {
  return <CvSheet lang="en" />;
}
