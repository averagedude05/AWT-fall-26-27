export const instant = false;
import {
  student,
  MAX_CREDITS,
  MAX_SEATS,
  initialCourses
} from "../../data";
import "../../../style.css";
import { notFound } from 'next/navigation'
export default async function CourseCard({params}:{params:Promise<{code:string}>}){
    const { code } = await params;
    const course=initialCourses.find((c)=>c.code.replace(" ","-")===code);
    if(!course){
        notFound();
    }
    const completed=course.prereq.every((p) => student.completed.includes(p));
    return (
        <div>
            <h1>{course.name}</h1>
            <p>Code: {course.code}</p>
            <p>Credits: {course.credits}</p>
            <p>Prerequisites: {course.prereq.join(",")}</p>
            <p>Seats: {course.enrolled}</p>
            <p> 
                {completed?"Elligble":"Not Elligible"};   
            </p>
        </div>
    );
}   