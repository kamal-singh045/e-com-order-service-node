import express from "express";
import orderRoutes from "./routes/order.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/order", orderRoutes);

app.listen(3000, () => {
  console.log("Server is running on port: 3000");
});
