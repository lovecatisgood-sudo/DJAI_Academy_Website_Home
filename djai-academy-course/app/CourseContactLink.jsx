"use client";

import { courseContactHref, recordCourseEnquiry } from "./lib/courseEnquiry";

export default function CourseContactLink({ children, className = "button" }) {
  return <a className={className} href={courseContactHref} onClick={() => recordCourseEnquiry(window)}>{children}</a>;
}
