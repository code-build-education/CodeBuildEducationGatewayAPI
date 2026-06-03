import { PrismaClient } from "@prisma/client";
import { StudentDto, UpdateStudentDto } from "../dtos/studentDto";

// Class for handling the student repository methods
export class StudentRepository {
    // Vars
    private prisma = new PrismaClient();
    // Constructor for the StudentRepository class
    constructor() {
        this.prisma = new PrismaClient();
    }

    // Method for get all students
    async getAllStudents() {
        try {
            // Find all students
            const students = await this.prisma.student.findMany();
            // Return students
            return students;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error getting all students in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for get student by id
    async getStudentById(id: string) {
        try {
            // Find student by id
            const student = await this.prisma.student.findUnique({
                where: {
                    id: id
                }
            });
            // Return student
            return student;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error getting student by id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for get student by user id
    async getStudentByUserId(userId: string) {
        try {
            // Find student by user id
            const student = await this.prisma.student.findUnique({
                where: {
                    userId: userId
                }
            });
            // Return student
            return student;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error getting student by user id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for create student
    async createStudent(data: StudentDto) {
        try {
            // Create student
            const student = await this.prisma.student.create({
                data: {
                    username: data.username,
                    email: data.email,
                    phone: data.phone,
                    university: data.university,
                    career: data.career,
                    city: data.city,
                    country: data.country,
                    currentLevel: data.currentLevel,
                    currentPoints: data.currentPoints,
                    image: data.image,
                    socialNetworks: data.socialNetworks,
                    learningProgress: data.learningProgress,
                    activityHistory: data.activityHistory,
                    friends: data.friends,
                    listExercises: data.listExercises,
                    userId: data.userId
                }
            });
            // Return student
            return student;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error creating student in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for update student
    async updateStudentById(data: StudentDto, id: string) {
        try {
            // Update student
            const student = await this.prisma.student.update({
                where: {
                    id: id
                },
                data: {
                    username: data.username,
                    email: data.email,
                    phone: data.phone,
                    university: data.university,
                    career: data.career,
                    city: data.city,
                    country: data.country,
                    currentLevel: data.currentLevel,
                    currentPoints: data.currentPoints,
                    image: data.image,
                    socialNetworks: data.socialNetworks,
                    learningProgress: data.learningProgress,
                    activityHistory: data.activityHistory,
                    friends: data.friends,
                    listExercises: data.listExercises
                }
            });
            // Return student
            return student;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error updating student in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for update studen for user id
    async updateStudentByUserId(data: UpdateStudentDto, userId: string) {
        try {
            // Update student
            const student = await this.prisma.student.update({
                where: {
                    userId: userId
                },
                data: {
                    username: data.username,
                    phone: data.phone,
                    university: data.university,
                    career: data.career,
                    city: data.city,
                    country: data.country,
                    currentLevel: data.currentLevel,
                    currentPoints: data.currentPoints,
                    image: data.image,
                    socialNetworks: data.socialNetworks,
                    learningProgress: data.learningProgress,
                    activityHistory: data.activityHistory,
                    friends: data.friends,
                    listExercises: data.listExercises
                }
            });
            // Return student
            return student;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error updating student by user id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for delete student
    async deleteStudentById(id: string) {
        try {
            // Delete student
            const student = await this.prisma.student.delete({
                where: {
                    id: id
                }
            });
            // Return student
            return student;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error deleting student in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }
}