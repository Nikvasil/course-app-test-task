import React from "react";
import type {Course} from "../types/types.ts";
import {useSelector, useDispatch} from 'react-redux';
import type {AppDispatch} from "../stores/store.ts";
import {purchaseCourse, selectPurchasedCourses, selectPurchaseStatus} from "../features/purchasesSlice.ts";

interface CourseProps {
    course: Course;
    onSelect: () => void;
}

export const CourseCard: React.FC<CourseProps> = ({course, onSelect}) => {
    const dispatch: AppDispatch = useDispatch();
    const purchasedIds = useSelector(selectPurchasedCourses);
    const status = useSelector(selectPurchaseStatus);
    const isPurchased = purchasedIds.includes(course.id);
    const isLoading = status === 'loading';

    const handleBuyClick = (event: React.MouseEvent) => {
        event.stopPropagation();
        dispatch(purchaseCourse(course.id));
    };

    return <article onClick={onSelect}>
        <h2>{course.name}</h2>
        <p>{course.description}</p>
        <p>Price: {course.price}</p>
        <button onClick={handleBuyClick} disabled={isPurchased || isLoading}>
            {isPurchased ? '✓ Bought' : (isLoading ? 'Handling...' : 'Buy')}
        </button>
    </article>
}