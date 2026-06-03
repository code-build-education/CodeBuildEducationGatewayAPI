import express, { Request, Response } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { TeacherController } from "../controllers/teacherController";


// Class for routes teacher
export class TeacherRoute {
    // Vars private
    private teacherController: TeacherController;

    // Vars public
    public router = express.Router();

    // Constructor
    constructor() {
        // Instance controller
        this.teacherController = new TeacherController();
    }

    // Method for initializing routes
    public routesTeacher(): void {
        // Get all teachers route
        this.router.get("/teacher", authMiddleware, async (req: Request, res: Response) => {
            await this.teacherController.getAllTeachers(req, res);
        });
        // Get teacher by user id route
        this.router.get("/teacher/:userId", authMiddleware, async (req: Request, res: Response) => {
            await this.teacherController.getTeacherByUserId(req, res);
        });
        // Update teacher by user id route
        this.router.put("/teacher/:userId", authMiddleware, async (req: Request, res: Response) => {
            await this.teacherController.updateTeacherByUserId(req, res);
        });
    }
}