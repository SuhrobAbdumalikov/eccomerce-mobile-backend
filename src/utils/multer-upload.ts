import { randomUUID } from "crypto";
import multer from "multer";
import path from "path";
import fs from "fs";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!fs.existsSync(path.join(__dirname, "..", "..", "public", "uploads"))) {
      fs.mkdirSync(path.join(__dirname, "..", "..", "public", "uploads"));
    }
    cb(null, path.join(__dirname, "..", "..", "public", "uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, `${randomUUID()}${path.extname(file.originalname)}`);
  },
});

export const uploadImage = multer({ storage: storage });
