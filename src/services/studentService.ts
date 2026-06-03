import { StudentDto, UpdateStudentDto } from "../dtos/studentDto";
import { StudentRepository } from "../repositories/studentRepository";

// Class for handling the student service methods
export class StudentService {
    // Vars
    private studentRepository: StudentRepository;

    // Constructor for the StudentService class
    constructor() {
        this.studentRepository = new StudentRepository();
    }

    // Method for getting all students
    async getAllStudents() {
        try {
            // Get all students
            const students = await this.studentRepository.getAllStudents();
            // Return students
            return students;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error getting all students:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for getting a student by id
    async getStudentById(id: string) {
        try {
            // Get student by id
            const student = await this.studentRepository.getStudentById(id);
            // Return student
            return student;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error getting student by id:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for getting a student by user id
    async getStudentByUserId(userId: string) {
        try {
            // Get student by user id
            const student = await this.studentRepository.getStudentByUserId(userId);
            // Return student
            return student;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error getting student by user id:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for creating a student
    async createStudent(data: StudentDto) {
        try {
            // Create student
            const student = await this.studentRepository.createStudent(data);
            // Return student
            return student;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error creating student:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for updating a student
    async updateStudent(data: StudentDto, id: string) {
        try {
            // Update student
            const student = await this.studentRepository.updateStudentById(data, id);
            // Return student
            return student;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error updating student:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for updating a student by user id
    async updateStudentByUserId(data: UpdateStudentDto, userId: string) {
        try {
            // Update student
            const student = await this.studentRepository.updateStudentByUserId(data, userId);
            // Return student
            return student;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error updating student by user id:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method for deleting a student    
    async deleteStudent(id: string) {
        try {
            // Delete student
            const student = await this.studentRepository.deleteStudentById(id);
            // Return student
            return student;
        } catch (error) {
            //Manage error
            if (error instanceof Error) {
                console.error("Error deleting student:", error.message);
                return { error: error.message };
            }
        }
    }
}