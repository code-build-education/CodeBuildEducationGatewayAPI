// Interface for Login DTO
export interface LoginDto {
    email: string;
    password: string;
}

// Interface for Register DTO
export interface RegisterDto {
    username: string;
    email: string;
    password: string;
    typeProfile: string;
}

//Interface for Token response
export interface LoginResponse {
    userId: string;
    typeProfile: string;
    bearerToken: string;
}

// Interface for Error response
export interface ErrorResponse {
    error: string;
}