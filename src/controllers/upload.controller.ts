import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export const UploadController = {
  uploadImage: async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        throw Error("File not found");
      } else {
        return res
          .status(StatusCodes.OK)
          .json({ success: true, filename: req.file.filename });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  },
};
