import React from "react";
import type {Course} from "../types/types.ts";

interface CourseProps {
    selected: Course;
    onClose: () => void;
}

export const VideoModal: React.FC<CourseProps> = ({selected, onClose}) => {
    return <>
        <button onClick={onClose}> Hide video </button>
        <video controls={true} autoPlay={true} src={selected.videoURL}/>
    </>
}