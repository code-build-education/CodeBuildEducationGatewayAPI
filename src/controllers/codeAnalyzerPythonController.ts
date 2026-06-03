import { Request, Response } from "express";
import { CodeAnalyzerPythonService } from "../services/codeAnalyzerPythonService";
import { codeValidation } from "../validations/codeValidation";

// Class for handling the code analyzer controller methods
export class CodeAnalyzerPythonController {
    // Vars
    private codeAnalyzerPythonService: CodeAnalyzerPythonService;

    // Constructor for the CodeAnalyzerPythonController class
    constructor() {
        this.codeAnalyzerPythonService = new CodeAnalyzerPythonService();
    }

    // Method for posting code to the code analyzer service
    async feedBackAnalyzeCodePython(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = codeValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            } else {
                // Post code to code analyzer service
                const response = await this.codeAnalyzerPythonService.feedBackAnalyzeCodePython(data);
                // Return response
                return res.status(200).json(response);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error posting code to code analyzer service in controller" });
        }
    }

    // Method for posting code to the code analyzer service
    async securityAnalyzeCodePython(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = codeValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            } else {
                // Post code to code analyzer service
                const response = await this.codeAnalyzerPythonService.securityAnalyzeCodePython(data);
                // Return response
                return res.status(200).json(response);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error posting code to code analyzer service in controller" });
        }
    }

    // Method for posting code to the code analyzer service
    async typeAnalyzeCodePython(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = codeValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            } else {
                // Post code to code analyzer service
                const response = await this.codeAnalyzerPythonService.typeAnalyzeCodePython(data);
                // Return response
                return res.status(200).json(response);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error posting code to code analyzer service in controller" });
        }
    }
}