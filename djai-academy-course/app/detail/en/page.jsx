import CourseDetailPage from "../../CourseDetailPage";

export const metadata = {
  title: "AI Masterclass Curriculum and Schedule | DJAI Academy",
  description:
    "Explore the AI Masterclass curriculum and example itinerary. Contact us for the next lesson. Learn Vibe Coding, plan, build, and launch a real product with AI in one day.",
  alternates: {
    canonical: "/course/detail/en/",
    languages: {
      th: "/course/detail/",
      en: "/course/detail/en/",
      vi: "/course/detail/vi/",
      "x-default": "/course/detail/"
    }
  },
  openGraph: {
    title: "AI Masterclass Curriculum and Schedule",
    description: "A full-day hands-on AI workshop by DJAI Academy. Contact us for the next lesson date.",
    url: "/course/detail/en/",
    images: ["/course/assets/community2-display.webp"],
    type: "website"
  }
};

export default function CourseDetailEnglish() {
  return <CourseDetailPage locale="en" />;
}
