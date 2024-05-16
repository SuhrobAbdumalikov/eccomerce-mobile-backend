import { Router } from "express";
import { uploadImage } from "../utils";
import { UploadController } from "../controllers";

const router = Router();

router.post("/", uploadImage.single("file"), UploadController.uploadImage);

export default router;
