import type { Metadata } from "next";
import { CvSheet } from "@/components/cv-sheet";
import { cv } from "@/content/cv";

const { title, description } = cv.id.page;
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/cv/id", languages: { en: "/cv", id: "/cv/id" } },
  openGraph: { title, description, url: "/cv/id", locale: "id_ID" },
};

export default function IndonesianCv() {
  return <CvSheet lang="id" />;
}
