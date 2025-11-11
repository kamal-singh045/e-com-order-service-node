import { Router } from "express";
import orderControllers from "../controllers/order.controllers.js";
import ValidateRole from "../middlewares/ValidateRole.middleware.js";
import { RoleEnum } from "../enums/role.enum.js";
import { ValidateRequest } from "../middlewares/ValidateRequest.middleware.js";
import {
  getOrderDetailSchema,
  getOrderListSchema,
  updateOrderParamsSchema,
  updateOrderSchema
} from "../validators/order.validator.js";

const router = Router();

router.post("/", orderControllers.createOrder);
router.get("/", ValidateRequest({ query: getOrderListSchema }), orderControllers.getOrdersList);
router.get("/:orderId", ValidateRequest({ params: getOrderDetailSchema }), orderControllers.getOrderById);
router.post("/:orderId",
  ValidateRole([RoleEnum.ADMIN]),
  ValidateRequest({ body: updateOrderSchema, params: updateOrderParamsSchema }),
  orderControllers.updateOrder
);

export default router;
