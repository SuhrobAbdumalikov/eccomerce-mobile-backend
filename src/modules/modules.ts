import mongoose from "mongoose";

import { USER_SCHEMA } from "./user-scheme";
import { PRODUCT_SCHEME } from "./product-scheme";
import { CollectionNames } from "../constants";
import { LIKED_PRODUCT_SCHEME } from "./liked-product-scheme";
import { SAVED_CART_SCHEME } from "./cart-scheme";

export const USER_MODEL = mongoose.model(CollectionNames.USER, USER_SCHEMA);
export const PRODUCT_MODEL = mongoose.model(
  CollectionNames.PRODUCT,
  PRODUCT_SCHEME
);
export const LIKED_PRODUCT_MODEL = mongoose.model(
  CollectionNames.LIKED_PRODUCT,
  LIKED_PRODUCT_SCHEME
);
export const SAVED_CART_MODEL = mongoose.model(
  CollectionNames.SAVED_CART,
  SAVED_CART_SCHEME
);
