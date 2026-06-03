import crypto from "crypto";

// Function to encrypt password
export function encryptPassword(password: string): { encryptedPassword: string } {
    try {
        // Create hash password
        const encryptedPassword = crypto.createHash("sha256").update(password).digest("hex")
        // Return object with hash
        return { encryptedPassword }
    } catch (error) {
        console.error("Error encrypt password:", error)
        return { encryptedPassword: "" }
    }
}