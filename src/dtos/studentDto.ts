// Interface for Student DTO
export interface StudentDto {
    username: string;
    email: string;
    phone: string;
    university: string;
    career: string;
    city: string;
    country: string;
    currentLevel: string;
    currentPoints: number;
    image: string;
    socialNetworks: Array<{ name: string; url: string; }>;
    learningProgress: Array<{ course: string; progress: number; }>;
    activityHistory: Array<{ date: string; activity: string; }>;
    friends: Array<{ id: string; username: string; }>;
    listExercises: Array<{ id: string; title: string; status: string; }>;
    userId: string;
}

// Interface for Update Student DTO
export interface UpdateStudentDto {
    username: string;
    phone: string;
    university: string;
    career: string;
    city: string;
    country: string;
    currentLevel: string;
    currentPoints: number;
    image: string;
    socialNetworks: Array<{ name: string; url: string; }>;
    learningProgress: Array<{ course: string; progress: number; }>;
    activityHistory: Array<{ date: string; activity: string; }>;
    friends: Array<{ id: string; username: string; }>;
    listExercises: Array<{ id: string; title: string; status: string; }>;
}