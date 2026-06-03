import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

// Interface to extend the Request interface
interface CustomRequest extends Request {
    user: string | jwt.JwtPayload;
}

// Middleware to verify the token
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
    try {
        // Create a custom request
        const customReq = req as CustomRequest;
        // Get the token from the request header
        const token = req.headers.authorization?.split(" ")[1]; // Bearer token
        // If token is not present return error
        if (!token) {
            res.status(401).json({ error: "Access denied, Token not found" });
            return;
        } else {
            // Verify the token
            const decoded = jwt.verify(token, process.env.TOKEN_SECRET as string) as jwt.JwtPayload;
            // If token is valid
            customReq.user = decoded;
            // Call the next middleware
            next();
        }
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({ error: "Access denied, Token expired" });
        } else if (error instanceof jwt.JsonWebTokenError) {
            res.status(403).json({ error: "Access denied, Invalid token" });
        } else {
            res.status(500).json({ error: (error as Error).message });
        }
    }
}
