import express, { Request, Response } from "express";
import { ArtificialIntelligenceController } from "../controllers/artificialIntelligenceController";

// Class for routes artificial intelligence
export class ArtificialIntelligenceRoute {
    // Vars private
    private artificialIntelligenceController: ArtificialIntelligenceController;

    // Vars public
    public router = express.Router();

    // Constructor
    constructor() {
        // Instance controller
        this.artificialIntelligenceController = new ArtificialIntelligenceController();
    }

    // Method for initializing routes
    public routesArtificialIntelligence(): void {
        // Post feedback AI route
        this.router.post("/artificial-intelligence-feedback", async (req: Request, res: Response) => {
            await this.artificialIntelligenceController.feedBackArtificialIntelligence(req, res);
        });
    }
}
