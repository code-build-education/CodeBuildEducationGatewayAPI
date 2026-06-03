import { PrismaClient } from "@prisma/client";
import { LoginDto, RegisterDto } from "../dtos/authDto";

// Class for handling the authentication repository methods
export class AuthRepository {
    // Vars
    private prisma = new PrismaClient();

    // Constructor for the AuthRepository class
    constructor() {
        this.prisma = new PrismaClient();
    }

    // Method for registering a user
    async registerUser(data: RegisterDto, encryptedPassword: string) {
        try {
            // Create user
            const user = await this.prisma.user.create({
                data: {
                    username: data.username,
                    email: data.email,
                    password: encryptedPassword,
                    typeProfile: data.typeProfile
                }
            });
            // Return user
            return user;
        } catch (error) {
             // Manage error
             if (error instanceof Error) {
                console.error("Error registering user in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for logging in
    async loginUser(data: LoginDto) {
        try {
            // Find user
            const user = await this.prisma.user.findUnique({
                where: {
                    email: data.email
                }
            });
            // Return user
            return user;
        } catch (error) {
             // Manage error
             if (error instanceof Error) {
                console.error("Error logging in user in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }

    // Method for finding a user by email
    async findUserByEmail(email: string) {
        try {
            // Find user
            const user = await this.prisma.user.findUnique({
                where: {
                    email: email
                }
            });
            // Return user
            return user;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error finding user by email in repository:", error.message)
                return { error: error.message }
            }
        } finally {
            await this.prisma.$disconnect();
        }
    }
}
