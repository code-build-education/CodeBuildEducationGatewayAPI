// Class consuming of the Code Analyzer Service
export class CodeRunnerService {
    // Method to post the code to the Code Analyzer Service
    async compilationCodePython(code: string) {
        try {
            // Call the Code Analyzer Service
            const response = await fetch(`${process.env.API_V1_CODE_BUILD_EDUCATION_CODE_RUNNER}/compilation-code-python`, {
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
                console.error("Error to post the Code Runner Service", error.message);
                return { error: error.message };
            }
        }
    }
}