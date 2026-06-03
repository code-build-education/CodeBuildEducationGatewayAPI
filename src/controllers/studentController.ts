import { Request, Response } from "express";
import { updateStudentValidation } from "../validations/studentValidation";
import { StudentService } from "../services/studentService";

// Class for handling the student controller methods
export class StudentController {
    // Vars
    private studentService: StudentService;

    // Constructor for the StudentController class
    constructor() {
        this.studentService = new StudentService();
    }

    // Method for get all students
    async getAllStudents(req: Request, res: Response) {
        try {
            // Get all students
            const students = await this.studentService.getAllStudents();
            // If exist students return students else return not found
            if (Array.isArray(students) && students.length > 0) {
                return res.status(200).json(students);
            } else {
                return res.status(404).json({ error: "Students not found" });
            }
        } catch (error) {
            return res.status(500).json({ error: "Error getting students in controller" });
        }
    }

    // Method for get student by user id
    async getStudentByUserId(req: Request, res: Response) {
        try {
            // Get user id from params
            const userId = req.params.userId;
            // Get student by user id
            const student = await this.studentService.getStudentByUserId(userId);
            // If exist student return students else return not found
            if (student !== null) {
                return res.status(200).json(student);
            } else {
                return res.status(404).json({ error: "Student not found" });
            }
        } catch (error) {
            return res.status(500).json({ error: "Error getting student by user id in controller" });
        }
    }

    // Method for update student by user id
    async updateStudentByUserId(req: Request, res: Response) {
        try {
            // Get user id from params
            const userId = req.params.userId;
            // Get student by user id
            const student = await this.studentService.getStudentByUserId(userId);
            // Check if student exists
            if (student !== null) {
                // Get student data from body
                const studentData = req.body;
                // Validate student data
                const { error } = updateStudentValidation.validate(studentData);
                if (error) {
                    return res.status(400).json({ error: error.details[0].message });
                } else {
                    // Update student by user id
                    const updatedStudent = await this.studentService.updateStudentByUserId(studentData, userId);
                    // Return updated student
                    return res.status(200).json(updatedStudent);
                }
            } else {
                return res.status(404).json({ error: "Student not found" });
            }
        } catch (error) {
            return res.status(500).json({ error: "Error updating student by user id in controller" });
        }
    }
}