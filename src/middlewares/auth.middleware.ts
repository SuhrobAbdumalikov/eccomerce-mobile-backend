import jwt from "jsonwebtoken";

import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { JWT_SECRET_KEY } from "../constants";
import { USER_MODEL } from "../modules";

export const Auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET_KEY);
    if (typeof decoded !== "string") {
      req.body.user = await USER_MODEL.findById(decoded.id);
    }
    next();
  } catch (error) {
    res.status(StatusCodes.UNAUTHORIZED).json({ error: error.message });
  }
};
