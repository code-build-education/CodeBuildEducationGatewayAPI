import crypto from "crypto";

// Function to decrypt password
export function verifyPassword (password: string, userProvidedPassword: string): boolean {
  try {
    // Verify password
    const passwordhVerify = crypto.createHash("sha256").update(userProvidedPassword).digest("hex")
    // Compare passwords
    const isPasswordCorrect = password === passwordhVerify
    // Return boolean
    return isPasswordCorrect
  } catch (error) {
    console.error("Error verify password:", error)
    return false
  }
}