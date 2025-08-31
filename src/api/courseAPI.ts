interface Course {
    id: number;
    name: string;
    description: string;
    videoURL: string;
    price: number;
}

const COURSES: Course[] = [
    {
        id: 0,
        name: "Course 1",
        description: "This is a Course 1",
        videoURL: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        price: 100
    },
    {
        id: 1,
        name: "Course 2",
        description: "This is a Course 2",
        videoURL: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        price: 200
    },
    {
        id: 2,
        name: "Course 3",
        description: "This is a Course 3",
        videoURL: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        price: 300
    },
    {
        id: 3,
        name: "Course 4",
        description: "This is a Course 4",
        videoURL: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        price: 400
    },
    {
        id: 4,
        name: "Course 5",
        description: "This is a Course 5",
        videoURL: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        price: 500
    },
    {
        id: 5,
        name: "Course 6",
        description: "This is a Course 6",
        videoURL: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        price: 600
    },
]

export const fetchCourses = async (): Promise<Course[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Imitation of success/unsuccessful fetching.
            if (Math.random() > 0.7) {
                reject(new Error("Error fetching courses"));
            } else {
                resolve(COURSES);
            }
        }, 1000);
    });
}

export const handlePurchase = async (): Promise<{ success: true }> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Imitation of success/unsuccessful fetching.
            if (Math.random() > 0.7) {
                reject(new Error("Error purchase. Try again."));
            } else {
                resolve({success: true});
            }
        }, 1500);
    });
};