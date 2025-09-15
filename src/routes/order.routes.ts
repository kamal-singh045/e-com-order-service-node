import { Router } from "express";
import { createOrder } from "../controllers/order.controllers.js";

const router = Router();

router.get("/:id", createOrder);
router.post("/", createOrder);


export default router;
