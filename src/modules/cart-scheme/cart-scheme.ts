import mongoose from "mongoose";
import { CollectionNames } from "../../constants";

export const SAVED_CART_SCHEME = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: CollectionNames.USER,
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: CollectionNames.PRODUCT,
  },
});
