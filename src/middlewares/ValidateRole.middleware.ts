// This Middleware validate the role if the user is ADMIN or EndUser
import { Request, Response, NextFunction } from "express";
import CustomError from "../utils/error/CustomError";
import { X_USER_ROLE } from "../utils/constants/AppConstants";
import { RoleEnum } from "../enums/role.enum";

export const ValidateRole = (roles: RoleEnum[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const role = (req.headers[X_USER_ROLE] || req.headers[X_USER_ROLE.toLowerCase()]) as RoleEnum;
    if (!roles.includes(role)) {
      throw new CustomError("Unauthorized", 401);
    }
    next();
  };
};

export default ValidateRole;
