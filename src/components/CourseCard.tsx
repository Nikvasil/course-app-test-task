import React from "react";

interface Course {
    id: number;
    name: string;
    description: string;
    videoURL: string;
    price: number;
}

interface CourseProps {
    course : Course
}

export const CourseCard: React.FC<CourseProps> = ({course}) => {
    return <article key={course.id}>
        <h2>{course.name}</h2>
        <p>{course.description}</p>
        <p>Price: {course.price}</p>
    </article>
}