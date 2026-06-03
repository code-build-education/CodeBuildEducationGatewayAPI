import { Request, Response } from "express";
import { AuthService } from "../services/authService";
import { loginValidation, registerValidation } from "../validations/authValidation";

// Class for handling the authentication controller methods
export class AuthController {
    // Vars
    private authService: AuthService;

    // Constructor for the AuthController class
    constructor() {
        this.authService = new AuthService();
    }

    // Method for registering a user
    async registerUser(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = registerValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            }
            // if user is already registered
            const userByEmail = await this.authService.findUserByEmail(data.email);
            // Check if user already exists
            if (userByEmail) {
                return res.status(400).json({ error: "User already exists" });
            } else {
                // Register user
                const user = await this.authService.registerUser(data);
                // Return user
                return res.status(201).json(user);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error registering user in controller" });
        }
    }

    // Method for logging in
    async loginUser(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = loginValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            }
            // Login user
            const user = await this.authService.loginUser(data);
            // Ensure user is not null
            if (!user || 'error' in user) {
                return res.status(400).json({ error: user.error });
            } else {
                // Return user
                return res.status(200).json(user);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error logging in user in controller" });
        }
    }
}