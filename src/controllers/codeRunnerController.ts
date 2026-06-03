import { Request, Response } from "express";
import { CodeRunnerService } from "../services/codeRunnerService";
import { codeValidation } from "../validations/codeValidation";

// Class for handling the code analyzer controller methods
export class CodeRunnerController {
    // Vars
    private codeRunnerService: CodeRunnerService;

    // Constructor for the CodeAnalyzerController class
    constructor() {
        this.codeRunnerService = new CodeRunnerService();
    }

    // Method for posting code to the code analyzer service
    async compilationCodePython(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = codeValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            } else {
                // Post code to code analyzer service
                const response = await this.codeRunnerService.compilationCodePython(data);
                // Return response
                return res.status(200).json(response);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error posting code to code analyzer service in controller" });
        }
    }
}