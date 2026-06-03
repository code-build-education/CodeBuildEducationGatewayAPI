// Interface for Teacher DTO
export interface TeacherDto {
    username: string;
    email: string;
    phone: string;
    university: string;
    career: string;
    city: string;
    country: string;
    image: string;
    socialNetworks: Array<{ name: string; url: string; }>;
    activityHistory: Array<{ date: string; activity: string; }>;
    friends: Array<{ id: string; username: string; }>;
    userId: string;
}

// Interface for Update Teacher DTO 
export interface UpdateTeacherDto {
    username: string;
    phone: string;
    university: string;
    career: string;
    city: string;
    country: string;
    image: string;
    socialNetworks: Array<{ name: string; url: string; }>;
    activityHistory: Array<{ date: string; activity: string; }>;
    friends: Array<{ id: string; username: string; }>;
}