import mongoose from "mongoose";

export const USER_SCHEMA = new mongoose.Schema({
  full_name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: false,
  },
  city: {
    type: String,
    required: false,
  },
  location: {
    type: String,
    required: false,
  },
  avatar: {
    type: String,
    required: false,
  },
  gender: {
    type: String,
    required: false,
  },
  birthday: {
    type: String,
    required: false,
  },
  role: {
    default: "USER",
    type: String,
  },
});
