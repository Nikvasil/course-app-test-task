interface Course {
    id: number;
    name: string;
    description: string;
    videoURL: string;
    price: number;
}

const COURSES: Course[] = [
    {id: 1, name: "Course 1", description: "This is a Course 1", videoURL:"", price: 100},
    {id: 2, name: "Course 2", description: "This is a Course 2", videoURL:"", price: 200},
    {id: 3, name: "Course 3", description: "This is a Course 3", videoURL:"", price: 300},
    {id: 4, name: "Course 4", description: "This is a Course 4", videoURL:"", price: 400},
    {id: 5, name: "Course 5", description: "This is a Course 5", videoURL:"", price: 500},
    {id: 6, name: "Course 6", description: "This is a Course 6", videoURL:"", price: 600},
]

export const fetchCourses = async () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Imitation of success/unsuccessful fetching.
            const rng = Math.round(Math.random());
            if (rng) resolve(COURSES);
            reject(COURSES);
        }, 1000);
    });

}