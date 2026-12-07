"use client";
import { useState } from "react";
import {
  student,
  MAX_CREDITS,
  MAX_SEATS,
  initialCourses
} from "../data";
import "../../style.css";
export default function RegisterPage(){
    const[register,setregister]=useState<typeof initialCourses>([]);
    const[message,setMessage]=useState("");
    const[courses,setCourses]=useState(initialCourses);
    const totalcr=register.reduce((sum, course) => sum + course.credits, 0);
    function takecourse({code}:{code:string}){
        const course=initialCourses.find((c)=>c.code===code);
        if (!course) return;
        
        if(register.some((c)=>c.code===code)){
            setMessage(`Error: already taken`);
             return;
        }
        const prereq=course.prereq.find((p)=>!student.completed.includes(p));
        if (prereq) {
        setMessage(`Cannot take ${course.code}. Prerequisite not completed: ${prereq}.`);
        return;
        }
        if(course.enrolled>=MAX_SEATS){
            setMessage(`${course.code} is full(40/40)`);
            return;
        }
        if(totalcr+course.credits>=MAX_CREDITS){
             setMessage(`Cannot take ${course.code}. Credit limit is 17(you have ${totalcr}cr).`);
             return;
        }
        setregister([...register, course]);
        setCourses(courses.map((c)=>c.code === code? { ...c, enrolled: c.enrolled + 1 }: c))
        setMessage(`${course.code} registered successfully.`);
        }
        function dropcourse({code}:{code:string}){
             const course=initialCourses.find((c)=>c.code===code);
            if (!course) return;
            setregister(register.filter((c) => c.code !== code));
            setCourses(courses.map((c)=>c.code === code? { ...c, enrolled: c.enrolled - 1 }: c));
            setMessage(`${course.code} dropped successfully.`);
        }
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
                    <th colSpan={2}>
                        Action
                    </th>
                </tr>
            </thead>
            <tbody>
                {courses.map((course) => (
                    <tr key={course.code}>
                        <td>{course.code}</td>
                        <td>{course.name}</td>
                        <td>{course.credits}</td>
                        <td>{course.prereq.join(",")}</td>
                        <td>{course.enrolled}</td>
                        <th><button onClick={()=>takecourse({code: course.code})}>Take</button></th>
                        <th><button onClick={()=>dropcourse({code: course.code})}>Drop</button></th>
                    </tr>
                ))}
            </tbody>
        </table>
        <p>{message}</p>
        <p>Total Credits: {totalcr} / {MAX_CREDITS}</p>
    </main>
    )

}