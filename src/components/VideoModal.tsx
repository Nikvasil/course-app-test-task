import React from "react";
import type {Course} from "../types";

interface CourseProps {
    selected: Course;
    onClose: () => void;
}

export const VideoModal: React.FC<CourseProps> = ({selected, onClose}) => {
    return <>
        <button onClick={onClose}> ✖ </button>
        <video controls={true} autoPlay={true} src={selected.videoURL}/>
    </>
}