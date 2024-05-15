import mongoose from "mongoose";
import server from "./server";
import { MONGODB_URL, PORT } from "./constants";

mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("🚀 ~ Database is connected successfully");
    server.listen(PORT, () => {
      console.log(`🚀 ~ Server is running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
