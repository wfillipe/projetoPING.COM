import express from "express";
import path from "node:path";
import api from "./routes";
import { errorHandler, notFound } from "./utils/errors";

export const app = express();
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});
app.use(express.json({ limit: "16kb" }));
app.use("/api", api);
app.use(express.static(path.resolve(process.cwd(), "public")));
app.use(notFound);
app.use(errorHandler);
