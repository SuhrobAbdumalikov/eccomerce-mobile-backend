import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export const CheckRole =
  (role: string) => async (req: Request, res: Response, next: NextFunction) => {
    if (req.body.user.role === role) {
      next();
    } else {
      res
        .status(StatusCodes.METHOD_NOT_ALLOWED)
        .json({ success: false, message: "You are not allowed" });
    }
  };
