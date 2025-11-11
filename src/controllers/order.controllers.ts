import { NextFunction, Request, Response } from "express";
import { X_USER_ID } from "../utils/constants/AppConstants.js";
import orderServices from "../services/order.services.js";
import { resolverPaginationQuery } from "../utils/helpers/resolvePaginationQuery.js";

class OrderControllers {
  createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req.headers[X_USER_ID] || req.headers[X_USER_ID.toLowerCase()]) as string;
      const response = await orderServices.createOrder(userId);
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  }

  updateOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = req.params.orderId as string;
      const response = await orderServices.updateOrder(orderId, req.body);
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  getOrderById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = req.params.orderId as string;
      const response = await orderServices.getOrderById(orderId);
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  getOrdersList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req.headers[X_USER_ID] || req.headers[X_USER_ID.toLowerCase()]) as string;
      const { page, limit } = resolverPaginationQuery(req.query);
      const response = await orderServices.getAllOrders(userId, { page, limit });
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new OrderControllers();
