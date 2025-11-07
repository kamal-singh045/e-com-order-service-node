import { Router } from "express";
import orderControllers from "../controllers/order.controllers.js";

const router = Router();

router.post("/", orderControllers.createOrder);

export default router;
