import express from "express";
import orderRoutes from "./routes/order.routes.js";
import healthRoutes from "./routes/health.routes.js";
import ErrorHandler from "./utils/error/ErrorHandler.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/order", orderRoutes);
app.use("/health", healthRoutes);

app.use(ErrorHandler);

app.listen(8083, () => {
  console.log("Server is running on port: 8083");
});
