import hashBcrypt from "bcrypt";

import { RegisterRequest } from "../types/auth.d";
import { USER_MODEL } from "../modules";
import { StatusCodes } from "http-status-codes";
import { Request, Response } from "express";

export const AuthController = {
  //!register
  register: async (req: Request, res: Response) => {
    const { full_name, email, password }: RegisterRequest = req.body;

    if (full_name && email && password) {
      const hashingPassword = await hashBcrypt.hash(password, 10);
      const user = await USER_MODEL.findOne({ email });

      if (user) {
        return res
          .status(StatusCodes.BAD_REQUEST)
          .json({ success: false, message: "User already exists" });
      } else {
        await USER_MODEL.create({
          full_name,
          email,
          password: hashingPassword,
        });
        res.status(StatusCodes.CREATED).json({
          success: true,
          message: "User created successfully",
        });
      }
    } else {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "All fields are required",
      });
    }
  },

  //!super admin
  superAdmin: async (req: Request, res: Response) => {},

  //!login
  login: async (req: Request, res: Response) => {},

  //!me
  getMe: async (req: Request, res: Response) => {},

  //!users
  getUsers: async (req: Request, res: Response) => {},
};
