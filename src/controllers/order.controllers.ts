import { Request, Response } from "express";
import prismaClient from "../utils/prismaClient.js";
import { IOrderInput } from "../interfaces/order.interface.js";

const createOrder = async (req: Request, res: Response) => {
  try {
    const data: IOrderInput = req.body;
    const { products, totalMrp, totalPrice } = data;
    const order = await prismaClient.order.create({
      data: {
        totalMrp,
        totalPrice,
        products: {
          createMany: {
            data: products
          }
        }
      },
    });
    console.log("Order is created Successfully");
    res.status(201).json({ message: "Order is created Successfully", data: order.id });
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message });
    }
    res.status(500).json({ message: "Something went wrong" });
  }
}

const getOrder = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const data = await prismaClient.order.findUnique({ where: { id } });
    res.status(200).json({
      message: "Order is fetched Successfully",
      data
    });
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message });
    }
    res.status(500).json({ message: "Something went wrong" });
  }
}

export { createOrder };
