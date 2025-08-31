import React from "react";
import type {Course} from "../types/types.ts";

interface CourseProps {
    course: Course;
    onSelect: () => void;
}

export const CourseCard: React.FC<CourseProps> = ({course, onSelect}) => {
    return <article onClick={onSelect}>
        <h2>{course.name}</h2>
        <p>{course.description}</p>
        <p>Price: {course.price}</p>
    </article>
}