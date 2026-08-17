const express = require("express");

const appRouter = require("./routers/appRouter");

const {
  notFound,
  errorHandler
} = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());

app.use("/api/v1", appRouter);

app.use(notFound);

app.use(errorHandler);

module.exports = app;