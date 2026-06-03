import express, { Request, Response } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { StudentController } from "../controllers/studentController";

// Class for routes student
export class StudentRoute {
    // Vars private
    private studentController: StudentController;

    // Vars public
    public router = express.Router();

    // Constructor
    constructor() {
        // Instance controller
        this.studentController = new StudentController();
    }

    // Method for initializing routes
    public routesStudent(): void {
        // Get all students route
        this.router.get("/student", authMiddleware, async (req: Request, res: Response) => {
            await this.studentController.getAllStudents(req, res);
        });
        // Get student by user id route
        this.router.get("/student/:userId", authMiddleware, async (req: Request, res: Response) => {
            await this.studentController.getStudentByUserId(req, res);
        });
        // Update student by user id route
        this.router.put("/student/:userId", authMiddleware, async (req: Request, res: Response) => {
            await this.studentController.updateStudentByUserId(req, res);
        });
    }
}