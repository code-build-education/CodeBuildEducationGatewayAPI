import { TeacherDto, UpdateTeacherDto } from "../dtos/teacherDto";
import { TeacherRepository } from "../repositories/teacherRepository";


// Class for handling the teacher service methods
export class TeacherService {
    // Vars
    private teacherRepository: TeacherRepository;
    
    // Constructor for the TeacherService class
    constructor() {
        this.teacherRepository = new TeacherRepository();
    }

    // Method for getting all teachers
    async getAllTeachers() {
        try {
            // Get all teachers
            const teachers = await this.teacherRepository.getAllTeachers();
            // Return teachers
            return teachers;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error getting all teachers:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for getting a teacher by id
    async getTeacherById(id: string) {
        try {
            // Get teacher by id
            const teacher = await this.teacherRepository.getTeacherById(id);
            // Return teacher
            return teacher;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error getting teacher by id:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for getting a teacher by user id
    async getTeacherByUserId(userId: string) {
        try {
            // Get teacher by user id
            const teacher = await this.teacherRepository.getTeacherByUserId(userId);
            // Return teacher
            return teacher;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error getting teacher by user id:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for creating a teacher
    async createTeacher(data: TeacherDto) {
        try {
            // Create teacher
            const teacher = await this.teacherRepository.createTeacher(data);
            // Return teacher
            return teacher;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error creating teacher:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for updating a teacher
    async updateTeacher(data: TeacherDto, id: string) {
        try {
            // Update teacher
            const teacher = await this.teacherRepository.updateTeacherById(data, id);
            // Return teacher
            return teacher;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error updating teacher:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for updating a teacher by user id
    async updateTeacherByUserId(data: UpdateTeacherDto, userId: string) {
        try {
            // Update teacher by user id
            const teacher = await this.teacherRepository.updateTeacherByUserId(data, userId);
            // Return teacher
            return teacher;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error updating teacher by user id:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for deleting a teacher
    async deleteTeacher(id: string) {
        try {
            // Delete teacher
            const teacher = await this.teacherRepository.deleteTeacherById(id);
            // Return teacher
            return teacher;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error deleting teacher:", error.message);
                return { error: error.message };
            }
        }
    }
}