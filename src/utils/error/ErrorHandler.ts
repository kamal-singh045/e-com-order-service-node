import CustomError from "./CustomError.js";
import { NextFunction, Request, Response } from "express";

const ErrorHandler = (
  error: Error | CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof CustomError) {
    return res.status(error.status).json({ message: error.message });
  }
  // Log unexpected errors
  console.log("Unexpected error", error);
  return res.status(500).json({ message: "Internal Server Error" });
}

export default ErrorHandler;
