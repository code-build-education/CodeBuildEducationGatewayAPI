// Class consuming of the Code Analyzer Python Service
export class CodeAnalyzerPythonService {
    // Method to post the code to the Code Analyzer Python Service
    async feedBackAnalyzeCodePython(code: string) {
        try {
            // Call the Code Analyzer Python Service
            const response = await fetch(`${process.env.API_V1_CODE_BUILD_EDUCATION_CODE_ANALYZER_PYTHON}/feedback-analyze-code-python`, {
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
                console.error("Error to post the code to the Code Analyzer Python Service Feed Back Code:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method to post the code to the Security Analyzer Python Service
    async securityAnalyzeCodePython(code: string) {
        try {
            // Call the Security Analyzer Python Service
            const response = await fetch(`${process.env.API_V1_CODE_BUILD_EDUCATION_CODE_ANALYZER_PYTHON}/security-analyze-code-python`, {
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
                console.error("Error to post the code to the Security Analyzer Python Service:", error.message);
                return { error: error.message };
            }
        }
    }

    // Method to post the code to the Type Analyzer Python Service
    async typeAnalyzeCodePython(code: string) {
        try {
            // Call the Type Analyzer Python Service
            const response = await fetch(`${process.env.API_V1_CODE_BUILD_EDUCATION_CODE_ANALYZER_PYTHON}/types-analyze-code-python`, {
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
                console.error("Error to post the code to the Type Analyzer Python Service:", error.message);
                return { error: error.message };
            }
        }
    }
}