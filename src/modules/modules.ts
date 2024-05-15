import mongoose from "mongoose";

import { USER_SCHEMA } from "./auth-scheme";
import { ADMIN_SCHEME } from "./admin-scheme";
import { PRODUCT_SCHEME } from "./product-scheme";

export const USER_MODEL = mongoose.model("user", USER_SCHEMA);
export const ADMIN_MODEL = mongoose.model("admin", ADMIN_SCHEME);
export const PRODUCT_MODEL = mongoose.model("product", PRODUCT_SCHEME);
