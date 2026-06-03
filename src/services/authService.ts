import { AuthRepository } from "../repositories/authRepository";
import { StudentRepository } from "../repositories/studentRepository";
import { TeacherRepository } from "../repositories/teacherRepository";
import { RegisterDto, LoginDto, LoginResponse, ErrorResponse } from "../dtos/authDto";
import { createJWToken } from "../utils/createJwtTokenUtil";
import { encryptPassword } from "../utils/encryptPasswordUtil";
import { verifyPassword } from "../utils/verifyPasswordUtil";

// Class for handling the authentication service methods
export class AuthService {
    // Vars
    private authRepository: AuthRepository;
    private studentRepository: StudentRepository;
    private teacherRepository: TeacherRepository;

    // Constructor for the AuthService class
    constructor() {
        this.authRepository = new AuthRepository();
        this.studentRepository = new StudentRepository();
        this.teacherRepository = new TeacherRepository();
    }

    // Method for registering a user
    async registerUser(data: RegisterDto) {
        try {
            // Get user by email
            const userByEmail = await this.authRepository.findUserByEmail(data.email);
            // If user is found
            if (userByEmail) {
                return { error: "User already exists" };
            } else {
                // Encrypt password
                const { encryptedPassword } = await encryptPassword(data.password);
                // Create user
                const user = await this.authRepository.registerUser(data, encryptedPassword);
                // If user is not created and is null
                if (!user) {
                    return { error: "Error registering user" };
                }
                // If user type is student 
                if (data.typeProfile === "student") {
                    // Create student
                    if ('id' in user) {
                        await this.studentRepository.createStudent(
                            {
                                username: data.username,
                                email: data.email,
                                phone: "",
                                university: "",
                                career: "",
                                city: "",
                                country: "",
                                image: "",
                                currentLevel: "",
                                currentPoints: 0,
                                socialNetworks: [],
                                learningProgress: [],
                                activityHistory: [],
                                friends: [],
                                listExercises: [],
                                userId: user.id
                            }
                        );
                    }
                } else if (data.typeProfile === "teacher") {
                    // Create teacher
                    if ('id' in user) {
                        await this.teacherRepository.createTeacher(
                            {
                                username: data.username,
                                email: data.email,
                                phone: "",
                                university: "",
                                career: "",
                                city: "",
                                country: "",
                                image: "",
                                socialNetworks: [],
                                activityHistory: [],
                                friends: [],
                                userId: user.id
                            }
                        );
                    }
                }
                // Return user
                return user;
            }
        } catch (error) {
            console.error("Error registering user:", error);
            return { error: "Error registering user" }
        }
    }

    // Method for logging in
    async loginUser(data: LoginDto): Promise<LoginResponse | ErrorResponse> {
        try {
            // Get user by email
            const userByEmail = await this.authRepository.findUserByEmail(data.email);
            // If user is not found
            if (!userByEmail) {
                return { error: "User not found" };
            }
            // Login user
            const user = await this.authRepository.loginUser(data);
            // Ensure user is not null
            if (!user || 'error' in user) {
                return { error: "Login failed" };
            }
            // Verify password
            const isPasswordCorrect = verifyPassword(user.password, data.password);
            if (!isPasswordCorrect) {
                return { error: "Password is incorrect" };
            }
            // Create JWT token
            const bearerToken = createJWToken({ id: user.id, email: user.email });
            // Response object
            const response: LoginResponse = {
                userId: user.id,
                typeProfile: user.typeProfile,
                bearerToken
            };
            // Return response
            return response;
        } catch (error) {
            console.error("Error logging in user:", error);
            return { error: "Error logging in user" };
        }
    }

    // Method for finding a user by email
    async findUserByEmail(email: string) {
        try {
            // Find user
            const user = await this.authRepository.findUserByEmail(email);
            // Return user
            return user;
        } catch (error) {
            // Manage error
            if (error instanceof Error) {
                console.error("Error finding user by email:", error.message);
                return { error: error.message };
            }
        }
    }
}   