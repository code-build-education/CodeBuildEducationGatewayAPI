import express, { Request, Response } from "express";
import { CodeRunnerController } from "../controllers/codeRunnerController";

// Class for routes code analyzer
export class CodeRunnerRoute {
    // Vars private
    private codeRunnerController: CodeRunnerController;

    // Vars public
    public router = express.Router();

    // Constructor
    constructor() {
        // Instance controller
        this.codeRunnerController = new CodeRunnerController();
    }
    
    // Method for initializing routes
    public routesCodeRunner(): void {
        // Post compilation code python route
        this.router.post("/code-runner-compilation-python", async (req: Request, res: Response) => {
            await this.codeRunnerController.compilationCodePython(req, res);
        });
    }
}
