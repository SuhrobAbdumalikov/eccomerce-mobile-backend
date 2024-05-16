import mongoose from "mongoose";

import { USER_SCHEMA } from "./user-scheme";
import { PRODUCT_SCHEME } from "./product-scheme";
import { UPLOAD_IMAGE_SCHEME } from "./upload-image-scheme";

export const USER_MODEL = mongoose.model("user", USER_SCHEMA);
export const PRODUCT_MODEL = mongoose.model("product", PRODUCT_SCHEME);
export const UPLOAD_IMAGE_MODEL = mongoose.model(
  "upload-image",
  UPLOAD_IMAGE_SCHEME
);
