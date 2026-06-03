import express, { Request, Response } from "express";
import { AuthController } from "../controllers/authController";

// Class for routes auth
export class AuthRoute {
    // Vars private
    private authController: AuthController;

    // Vars public
    public router = express.Router();

    // Constructor
    constructor() {
        // Instance controller
        this.authController = new AuthController();
    }
    
    // Method for initializing routes
    public routesAuth(): void {
        // Register user route
        this.router.post("/auth/register", async (req: Request, res: Response) => {
            await this.authController.registerUser(req, res);
        });
        // Login user route
        this.router.post("/auth/login", async (req: Request, res: Response) => {
            await this.authController.loginUser(req, res);
        });
    }
}