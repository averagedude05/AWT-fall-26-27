import Link from "next/link";
import {
  student,
  MAX_CREDITS,
  MAX_SEATS,
  initialCourses
} from "./data";
import "../style.css";
export default function HomePage() {
  return (
    <main>
     <h1>Welcome:{student.name}</h1>
     <p>Student Id:{student.id}</p>
     <p>Completed Courses:{student.completed.join(",")}</p>
     <h2>Registration Rules</h2>
      <p>1. No duplicate: You cannot register for a course you have already taken.</p>
      <p>2. Prerequisite: Every prerequisite must be in your completed courses.</p>
      <p>3. Seat limit: A course can have a maximum of 40 students.</p>
      <p>4. Credit limit: Total registered credits cannot exceed 17.</p>
    </main>
  );
}