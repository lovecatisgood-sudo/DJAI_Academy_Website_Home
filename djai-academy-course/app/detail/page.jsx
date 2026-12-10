import CourseDetailPage from "../CourseDetailPage";

export const metadata = {
  title: "หลักสูตรและตารางเรียน AI Masterclass | DJAI",
  description:
    "ดูหลักสูตรและตัวอย่างกำหนดการ AI Masterclass ติดต่อเราเพื่อสอบถามรอบถัดไป เรียน Vibe Coding วางแผน สร้าง และ launch โปรดักต์จริงด้วย AI ภายในหนึ่งวัน",
  alternates: {
    canonical: "/course/detail/",
    languages: {
      th: "/course/detail/",
      en: "/course/detail/en/",
      vi: "/course/detail/vi/",
      "x-default": "/course/detail/"
    }
  },
  openGraph: {
    title: "หลักสูตรและตารางเรียน AI Masterclass",
    description: "Workshop AI แบบลงมือทำเต็มวันโดย DJAI Academy ติดต่อเราเพื่อสอบถามรอบเรียนถัดไป",
    url: "/course/detail/",
    images: ["/course/assets/community2-display.webp"],
    type: "website"
  }
};

export default function CourseDetail() {
  return <CourseDetailPage locale="th" />;
}
