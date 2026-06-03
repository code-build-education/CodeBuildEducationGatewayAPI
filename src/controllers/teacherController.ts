import { Request, Response } from "express";
import { updateTeacherValidation } from "../validations/teacherValidation";
import { TeacherService } from "../services/teacherService";

// Class for handling the teacher controller methods
export class TeacherController {
    // Vars
    private teacherService: TeacherService;

    // Constructor for the TeacherController class
    constructor() {
        this.teacherService = new TeacherService();
    }

    // Method for get all teachers
    async getAllTeachers(req: Request, res: Response) {
        try {
            // Get all teachers
            const teachers = await this.teacherService.getAllTeachers();
            // If exist teachers return teachers else return not found
            if (Array.isArray(teachers) && teachers.length > 0) {
                return res.status(200).json(teachers);
            } else {
                return res.status(404).json({ error: "Teachers not found" });
            }
        } catch (error) {
            return res.status(500).json({ error: "Error getting teachers in controller" });
        }
    }

    // Method for get teacher by user id
    async getTeacherByUserId(req: Request, res: Response) {
        try {
            // Get user id from params
            const userId = req.params.userId;
            // Get teacher by user id
            const teacher = await this.teacherService.getTeacherByUserId(userId);
            // If exist teacher return teacher else return not found
            if (teacher !== null) {
                return res.status(200).json(teacher);
            } else {
                return res.status(404).json({ error: "Teacher not found" });
            }
        } catch (error) {
            return res.status(500).json({ error: "Error getting teacher by user id in controller" });
        }
    }

    // Method for update teacher by user id
    async updateTeacherByUserId(req: Request, res: Response) {
        try {
            // Get user id from params
            const userId = req.params.userId;
            // Get teacher by user id
            const teacher = await this.teacherService.getTeacherByUserId(userId);
            // Check if teacher exists
            if (teacher !== null) {
                // Get teacher data from body
                const teacherData = req.body;
                // Validate teacher
                const { error } = updateTeacherValidation.validate(teacherData);
                if (error) {
                    return res.status(400).json({ error: error.details[0].message });
                } else {
                    // Update teacher by user id
                    const updatedTeacher = await this.teacherService.updateTeacherByUserId(teacherData, userId);
                    // Return updated teacher
                    return res.status(200).json(updatedTeacher);
                }
            } else {
                return res.status(404).json({ error: "Teacher not found" });
            }
        } catch (error) {
            return res.status(500).json({ error: "Error updating teacher by user id in controller" });
        }
    }
}