import express, { Request, Response } from "express";
import { CodeAnalyzerPythonController } from "../controllers/codeAnalyzerPythonController";

// Class for routes code analyzer python
export class CodeAnalyzerPythonRoute {
    // Vars private
    private codeAnalyzerPythonController: CodeAnalyzerPythonController;

    // Vars public
    public router = express.Router();

    // Constructor
    constructor() {
        // Instance controller
        this.codeAnalyzerPythonController = new CodeAnalyzerPythonController();
    }

    // Method for initializing routes
    public routesCodeAnalyzerPython(): void {
        // Post feedback analyze code python route
        this.router.post("/code-analyzer-python/feedback", async (req: Request, res: Response) => {
            await this.codeAnalyzerPythonController.feedBackAnalyzeCodePython(req, res);
        });
        // Post security analyze code python route
        this.router.post("/code-analyzer-python/security", async (req: Request, res: Response) => {
            await this.codeAnalyzerPythonController.securityAnalyzeCodePython(req, res);
        });
        // Post type analyze code python route
        this.router.post("/code-analyzer-python/type", async (req: Request, res: Response) => {
            await this.codeAnalyzerPythonController.typeAnalyzeCodePython(req, res);
        });
    }
}
