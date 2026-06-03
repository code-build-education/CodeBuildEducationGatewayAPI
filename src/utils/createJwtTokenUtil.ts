import jwt from "jsonwebtoken";

// Function create a jwt token
export function createJWToken(payload: jwt.JwtPayload): string {
    try {
        // Create token
        const bearerToken = jwt.sign(payload, process.env.TOKEN_SECRET as string, { expiresIn: "1h" });
        // Return token
        return bearerToken;
    } catch (error) {
        console.error("Error create jwt token:", error);
        return error as string;
    }
}