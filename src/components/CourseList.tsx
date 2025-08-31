import React, {useEffect, useState} from "react";
import {fetchCourses} from "../api/courseAPI.ts";
import {CourseCard} from "./CourseCard.tsx";
import type {Course} from "../types/types.ts";
import {VideoModal} from "./VideoModal.tsx";
import {useSelector} from 'react-redux';
import {selectPurchaseError} from '../features/purchasesSlice';

export const CourseList: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [selected, setSelected] = useState<Course | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const purchaseError = useSelector(selectPurchaseError);

    useEffect(() => {
        // Boolean flag for a cleanup function.
        let isMounted = true;

        setLoading(true);
        setError(null);

        fetchCourses()
            .then((res) => {
                if (isMounted) {
                    setCourses(res);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err);
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return <>
        {loading && <h2> Loading... </h2>}
        {error && <h2 style={{color: 'red'}}>{error.message}</h2>}
        {purchaseError && <h2 style={{color: 'red'}}>{purchaseError}</h2>}
        {!selected && courses && courses.length > 0 &&
            courses.map(course =>
                <CourseCard
                    course={course}
                    key={course.id}
                    onSelect={() => setSelected(course)}
                />
            )
        }
        {selected && <VideoModal
            selected={selected}
            onClose={() => setSelected(null)}
        ></VideoModal>}
    </>
}