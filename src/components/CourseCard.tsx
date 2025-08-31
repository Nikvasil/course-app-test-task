import React, {useState} from "react";
import type {Course} from "../types/types.ts";
import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch} from "../stores/store.ts";
import {purchaseCourse, selectPurchasedCourses, selectPurchaseStatus} from "../features/purchasesSlice.ts";

interface CourseProps {
    course: Course;
    onSelect: () => void;
}

const baseCardStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    maxWidth: '350px',
    cursor: 'pointer',
};

const hoveredCardStyle: React.CSSProperties = {
    backgroundColor: '#3b3b3b'
};

const baseButtonStyle: React.CSSProperties = {
    padding: '10px 15px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    color: 'white',
    backgroundColor: '#007bff',
};

const purchasedButtonStyle: React.CSSProperties = {
    backgroundColor: '#28a745',
};

const disabledButtonStyle: React.CSSProperties = {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed',
};

export const CourseCard: React.FC<CourseProps> = ({course, onSelect}) => {
    const dispatch: AppDispatch = useDispatch();
    const purchasedIds = useSelector(selectPurchasedCourses);
    const status = useSelector(selectPurchaseStatus);
    const isPurchased = purchasedIds.includes(course.id);
    const isLoading = status === 'loading';

    const [isHovered, setIsHovered] = useState(false);

    const handleBuyClick = (event: React.MouseEvent) => {
        event.stopPropagation();
        dispatch(purchaseCourse(course.id));
    };

    const cardStyle = isHovered ? { ...baseCardStyle, ...hoveredCardStyle } : baseCardStyle;

    const getButtonStyle = () => {
        if (isPurchased) {
            return { ...baseButtonStyle, ...purchasedButtonStyle };
        }
        if (isLoading) {
            return { ...baseButtonStyle, ...disabledButtonStyle };
        }
        return baseButtonStyle;
    };

    return (
        <article
            onClick={onSelect}
            style={cardStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <h2>{course.name}</h2>
            <p>{course.description}</p>
            <p><b>Price:</b> {course.price} грн</p>
            <button
                onClick={handleBuyClick}
                disabled={isPurchased || isLoading}
                style={getButtonStyle()}
            >
                {isPurchased ? '✓ Bought' : (isLoading ? 'Handling...' : 'Buy')}
            </button>
        </article>
    );
}