import { Request, Response } from "express";
import { ArtificialIntelligenceService } from "../services/artificialIntelligenceService";
import { codeValidation } from "../validations/codeValidation";

// Class for handling the artificial intelligence controller methods
export class ArtificialIntelligenceController {
    // Vars
    private artificialIntelligenceService: ArtificialIntelligenceService;

    // Constructor for the ArtificialIntelligenceController class
    constructor() {
        this.artificialIntelligenceService = new ArtificialIntelligenceService();
    }

    // Method for posting feedback to the AI service
    async feedBackArtificialIntelligence(req: Request, res: Response) {
        try {
            // Get data from request body
            const data = req.body;
            // Validate data
            const { error } = codeValidation.validate(data);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            } else {
                // Post feedback to AI service
                const response = await this.artificialIntelligenceService.feedBackArtificialIntelligence(data);
                // Return response
                return res.status(200).json(response);
            }
        } catch (error) {
            return res.status(500).json({ error: "Error posting feedback to AI service in controller" });
        }
    }
}