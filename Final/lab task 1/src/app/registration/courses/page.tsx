import Link from "next/link";
export const instant = false
import {
  student,
  MAX_CREDITS,
  MAX_SEATS,
  initialCourses
} from "../data";

export default function CoursesPage(){
    return(
    <main>
        <table>
            <thead>
                <tr>
                    <th>
                        Code
                    </th>
                    <th>
                        Name
                    </th>
                    <th>
                        Credits
                    </th>
                    <th>
                        Prerequisites
                    </th>
                    <th>
                        Seats
                    </th>
                </tr>
            </thead>
            <tbody>
                {initialCourses.map((course) => (
                    <tr key={course.code}>
                        <td><Link href={`/registration/courses/${course.code.replace(" ","-")}`}>{course.code}</Link></td>
                        <td>{course.name}</td>
                        <td>{course.credits}</td>
                        <td>{course.prereq.join(",")}</td>
                        <td>{course.enrolled}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </main>
    )

}