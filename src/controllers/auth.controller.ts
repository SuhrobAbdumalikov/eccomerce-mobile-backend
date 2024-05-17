import hashBcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { LoginRequest, RegisterRequest } from "../types/auth.d";
import { USER_MODEL } from "../modules";
import { StatusCodes } from "http-status-codes";
import { Request, Response } from "express";
import { SuperAdminRequest } from "../types/super-admin";
import { ADMIN_KEY, JWT_SECRET_KEY, ROLES } from "../constants";

export const AuthController = {
  //!register
  register: async (req: Request, res: Response) => {
    try {
      const { full_name, email, password }: RegisterRequest = req.body;

      if (full_name && email && password) {
        const hashingPassword = await hashBcrypt.hash(password, 10);
        const user = await USER_MODEL.findOne({ email });

        if (user) {
          throw Error("User already exists");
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
        throw Error("All fields are required");
      }
    } catch (error) {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.message,
      });
    }
  },

  //!super admin
  superAdmin: async (req: Request, res: Response) => {
    try {
      const { email, full_name, password, reg_key }: SuperAdminRequest =
        req.body;

      if (email && full_name && password && reg_key) {
        const hashingPassword = await hashBcrypt.hash(password, 10);
        const super_admin = await USER_MODEL.findOne({ email });

        if (super_admin) {
          throw Error("Super admin already exists");
        } else {
          if (reg_key !== ADMIN_KEY) {
            throw Error("Invalid registration key");
          } else {
            await USER_MODEL.create({
              full_name,
              email,
              password: hashingPassword,
              role: ROLES.SUPER_ADMIN,
            });
            res.status(StatusCodes.CREATED).json({
              success: true,
              message: "Super admin created successfully",
            });
          }
        }
      } else {
        throw Error("All fields are required");
      }
    } catch (error) {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.message,
      });
    }
  },

  //!login
  login: async (req: Request, res: Response) => {
    try {
      const { email, password }: LoginRequest = req.body;
      if (email && password) {
        const user = await USER_MODEL.findOne({ email });
        if (user) {
          const isMatch = await hashBcrypt.compare(
            password,
            user.password as string
          );
          if (isMatch) {
            const token = jwt.sign({ id: user._id }, JWT_SECRET_KEY, {
              expiresIn: "1d",
            });
            return res
              .status(StatusCodes.OK)
              .json({ success: true, message: "Login successful", token });
          } else {
            throw Error("Password is incorrect");
          }
        } else {
          throw Error("User not found");
        }
      } else {
        throw Error("All fields are required");
      }
    } catch (error) {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.message,
      });
    }
  },

  //!me
  getMe: async (req: Request, res: Response) => {
    try {
      const { user } = req.body;

      if (!user) {
        throw Error("User not found");
      } else {
        return res.status(StatusCodes.OK).json({ success: true, data: user });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  },

  //!users
  getUsers: async (req: Request, res: Response) => {
    try {
      const users = await USER_MODEL.find({ role: ROLES.USER });
      if (!users) {
        throw Error("Users not found");
      } else {
        return res.status(StatusCodes.OK).json({ success: true, data: users });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  },

  //!update user
  updateUser: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const {
        full_name,
        email,
        password,
        phone,
        address,
        city,
        country,
        avatar,
      }: RegisterRequest = req.body;
      const user = await USER_MODEL.findByIdAndUpdate(id, {
        full_name,
        email,
        password,
        phone,
        address,
        city,
        country,
        avatar,
      });

      if (!user) {
        throw Error("User not found");
      } else {
        return res.status(StatusCodes.OK).json({ success: true, data: user });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  },
};
