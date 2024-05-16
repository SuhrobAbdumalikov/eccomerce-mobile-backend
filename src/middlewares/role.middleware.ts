import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export const CheckRole =
  (role: string) => async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.body.user.role !== role) {
        throw Error("Forbidden");
      }
      next();
    } catch (error) {
      res
        .status(StatusCodes.FORBIDDEN)
        .json({ success: false, message: error.message });
    }
  };
