import express from "express";
import { routes } from "./routes";

const server = express();
server.use(express.json());

//! Routes
routes.forEach(({ path, route }) => server.use(path, route));

export default server;
