import CustomError from "./CustomError.js";
import { NextFunction, Request, Response } from "express";

const ErrorHandler = (
  error: Error | CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log unexpected errors
  console.error(error);
  if (error instanceof CustomError) {
    return res.status(error.status).json({ success: false, message: error.message });
  }

  return res.status(500).json({ success: false, message: "Internal Server Error" });
}

export default ErrorHandler;
