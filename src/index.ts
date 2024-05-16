import express from "express";
import { routes } from "./routes";

const server = express();
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(express.static("public"));

//! Routes
routes.forEach(({ path, route }) => server.use(path, route));

export default server;
