import React, {useEffect, useState} from "react";
import {fetchCourses} from "../api/courseAPI.ts";
import {CourseCard} from "./CourseCard.tsx";

interface Course {
    id: number;
    name: string;
    description: string;
    videoURL: string;
    price: number;
}

export const CourseList: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        fetchCourses()
            .then((res) => setCourses(res))
            .catch((err) => setError(err))
            .finally(() => setLoading(false));
    }, []);

    return <>
        {loading && <h2> Loading... </h2>}
        {error && <h2>{error.message}</h2>}
        {courses && courses.length > 0 &&
            courses.map(course =>
                <CourseCard course={course}></CourseCard>
            )
        }
    </>
}