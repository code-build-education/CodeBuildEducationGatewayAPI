import { PrismaClient } from "@prisma/client";
import { TeacherDto, UpdateTeacherDto } from "../dtos/teacherDto";

// Class for handling the teacher repository methods
export class TeacherRepository {
    // Vars
    private prisma = new PrismaClient();

    // Constructor for the TeacherRepository class
    constructor() {
        this.prisma = new PrismaClient();
    }

    // Method for get all teachers
    async getAllTeachers() {
        try {
            // Find all teachers
            const teachers = await this.prisma.teacher.findMany();
            // Return teachers
            return teachers;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error getting all teachers in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for get teacher by id
    async getTeacherById(id: string) {
        try {
            // Find teacher by id
            const teacher = await this.prisma.teacher.findUnique({
                where: {
                    id: id
                }
            });
            // Return teacher
            return teacher;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error getting teacher by id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for get teacher by user id
    async getTeacherByUserId(userId: string) {
        try {
            // Find teacher by user id
            const teacher = await this.prisma.teacher.findUnique({
                where: {
                    userId: userId
                }
            });
            // Return teacher
            return teacher;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error getting teacher by user id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for create teacher
    async createTeacher(data: TeacherDto) {
        try {
            // Create teacher
            const teacher = await this.prisma.teacher.create({
                data: {
                    username: data.username,
                    email: data.email,
                    phone: data.phone,
                    university: data.university,
                    career: data.career,
                    city: data.city,
                    country: data.country,
                    image: data.image,
                    socialNetworks: data.socialNetworks,
                    activityHistory: data.activityHistory,
                    friends: data.friends,
                    userId: data.userId
                }
            });
            // Return teacher
            return teacher;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error creating teacher in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for update teacher by id
    async updateTeacherById(data: TeacherDto, id: string) {
        try {
            // Update teacher by id
            const teacher = await this.prisma.teacher.update({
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
                    image: data.image,
                    socialNetworks: data.socialNetworks,
                    activityHistory: data.activityHistory,
                    friends: data.friends
                }
            });
            // Return teacher
            return teacher;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error updating teacher by id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for update teacher by user id
    async updateTeacherByUserId(data: UpdateTeacherDto, userId: string) {
        try {
            // Update teacher by user id
            const teacher = await this.prisma.teacher.update({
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
                    image: data.image,
                    socialNetworks: data.socialNetworks,
                    activityHistory: data.activityHistory,
                    friends: data.friends
                }
            });
            // Return teacher
            return teacher;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error updating teacher by user id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for delete teacher by id
    async deleteTeacherById(id: string) {
        try {
            // Delete teacher by id
            const teacher = await this.prisma.teacher.delete({
                where: {
                    id: id
                }
            });
            // Return teacher
            return teacher;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error deleting teacher by id in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }
}