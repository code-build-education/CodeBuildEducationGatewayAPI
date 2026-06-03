// Class consuming of the Artificial Intelligence Service
export class ArtificialIntelligenceService {
    // Method to post the code to the AI Service
    async feedBackArtificialIntelligence(code: string) {
        try {
            // Call the AI Service
            const response = await fetch(`${process.env.API_V1_CODE_BUILD_EDUCATION_AI}/feedback-artificial-intelligence`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(code)
            });
            // Get the response data
            const responseData = await response.json();
            // Return the response
            return responseData;
        } catch (error) {
            // Manage the error
            if (error instanceof Error) {
                console.error("Error to post the code to the AI Service:", error.message);
                return { error: error.message };
            }
        }
    }
}