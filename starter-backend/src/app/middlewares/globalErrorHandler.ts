import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  let statusCode = err?.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
  let success = false;
  let message = err?.message || "Something went wrong!";
  let error = err;
  let errorDetails: any[] = [];

  // Zod validation error
  if (err?.name === "ZodError") {
    statusCode = httpStatus.BAD_REQUEST;
    message = "Validation Error";
    errorDetails = Array.isArray(err.errors)
      ? err.errors.map((e: any) => ({
          field: e.path.join("."),
          message: e.message,
        }))
      : [];
  }

  // Prisma unique constraint
  else if (err?.code === "P2002") {
    statusCode = httpStatus.CONFLICT;
    message = "Duplicate field value";
    errorDetails = [
      {
        field: Array.isArray(err.meta?.target) ? err.meta.target.join(", ") : "",
        message: "This value already exists",
      },
    ];
  }

  // Prisma record not found
  else if (err?.code === "P2025") {
    statusCode = httpStatus.NOT_FOUND;
    message = "Resource not found";
    errorDetails = [];
  }

  // Custom AppError fallback
  else if (Array.isArray(err?.errorDetails)) {
    errorDetails = err.errorDetails;
  }

  res.status(statusCode).json({
    success,
    message,
    error,
    errorDetails,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default globalErrorHandler;