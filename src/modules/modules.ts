import mongoose from "mongoose";

import { USER_SCHEMA } from "./user-scheme";
import { PRODUCT_SCHEME } from "./product-scheme";

export const USER_MODEL = mongoose.model("user", USER_SCHEMA);
export const PRODUCT_MODEL = mongoose.model("product", PRODUCT_SCHEME);
