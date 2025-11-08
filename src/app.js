import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

const app = express();

app.use(express.urlencoded({ limit: "100kb" }));
app.use(express.json({ limit: "100kb", extended: true }));
app.use(cookieParser());
app.use(cors({ origin: "*" }));

import testRouter from "./routes/test.routes.js";
app.use("/test", testRouter);

app.use((err, req, res, next) => {

});

export default app;