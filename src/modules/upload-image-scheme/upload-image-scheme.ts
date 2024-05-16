import mongoose from "mongoose";

export const UPLOAD_IMAGE_SCHEME = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
});
