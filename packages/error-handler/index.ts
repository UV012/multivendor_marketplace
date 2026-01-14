// import exp from "constants";

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;
    public readonly details?: any;

    constructor(
        message: string,
        statusCode: number,
        isOperational: true,
        details?: any
    ) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.details = details;
        Error.captureStackTrace(this);
      }
}

// Not Found Error
export class NotFoundError extends AppError {
    constructor(message = 'Resource not found') {
        super(message, 404, true);
    }
}

// Validation Error (use for joi/zod/react-hook-form validation errors)
export class ValidationError extends AppError {
    constructor(message = 'Invalid request data', details?: any) {
        super(message, 400, true, details);
    }
}

// Unauthorized Error
export class AuthError extends AppError {
    constructor(message = 'Unauthorized access') {
        super(message, 401, true);
    }
}

// Forbidden Error (Insufficient permissions)
export class ForbiddenError extends AppError {
    constructor(message = 'Forbidden access') {
        super(message, 403, true);
    }
}

// Database Error (MongoDB, PostgreSQL Errors)
export class DatabaseError extends AppError {
    constructor (message = 'Database Error', details?: any) {
        super(message, 500, true, details);
    }
}

// Rate limit error
export class RateLimitError extends AppError {
    constructor (message = 'Too many requests, please try again later') {
        super(message, 429, true);
    }
}

