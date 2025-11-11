class CustomError extends Error {
  public status: number;

  constructor(message: string, status: number) {
    super(message);
    this.message = message;
    this.status = status;

    // Restore prototype chain (important for instanceof checks)
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this);
  }
}

export default CustomError;
