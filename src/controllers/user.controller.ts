import { StatusCodes } from "http-status-codes";
import { ROLES } from "../constants";
import { USER_MODEL } from "../modules";
import { Request, Response } from "express";
import { RegisterRequest } from "../types/auth";

export class UserController {
  //!users
  public static async getUsers(req: Request, res: Response) {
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
  }

  //!user
  public static async getUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await USER_MODEL.findById(id);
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
  }

  //!update user
  public static async updateUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const {
        full_name,
        email,
        password,
        phone,
        city,
        location,
        avatar,
        gender,
        birthday,
      }: RegisterRequest = req.body;
      const user = await USER_MODEL.findByIdAndUpdate(id, {
        full_name,
        email,
        password,
        phone,
        city,
        location,
        avatar,
        gender,
        birthday,
      });

      if (!user) {
        throw Error("User not found");
      } else {
        return res.status(StatusCodes.OK).json({
          success: true,
          message: "User successfully updated",
          data: user,
        });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! delete user
  public static async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deletedUser = await USER_MODEL.findByIdAndDelete(id);
      if (!deletedUser) {
        throw Error("User not found");
      } else {
        return res
          .status(StatusCodes.OK)
          .json({ success: true, message: "User successfully deleted" });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }
}
