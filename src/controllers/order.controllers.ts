import { Request, Response } from "express";
import { X_USER_ID } from "../utils/constants/AppConstants.js";
import orderServices from "../services/order.services.js";

class OrderControllers {
  createOrder = async (req: Request, res: Response) => {
    const userId = req.headers[X_USER_ID] as string;
    console.log({ userId });
    const response = await orderServices.createOrder(userId);
    res.status(201).json({ message: response });
  }
}

export default new OrderControllers();
