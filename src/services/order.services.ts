import { PaymentType } from "@prisma/client";
import { IApiResponse, IPaginatedInput } from "../interfaces/index.js";
import { IOrderByIdResponse, IUpdateOrderInput } from "../interfaces/order.interface.js";
import CustomError from "../utils/error/CustomError.js";
import { inventoryGrpcClientWrapper } from "../utils/grpc/inventory.grpc.js";
import prismaClient from "../utils/lib/prismaClient.js";
class OrderServices {
  createOrder = async (userId: string): Promise<IApiResponse<void>> => {
    const cartData = await inventoryGrpcClientWrapper.getUserCart(userId);
    if (!cartData.items.length) {
      throw new CustomError("Cart is empty", 400);
    }
    // else create order for this user
    const order = await prismaClient.order.create({
      data: {
        userId,
        totalMrp: cartData.totalMrp,
        totalPrice: cartData.totalPrice,
        paymentType: PaymentType.CASH,
        products: {
          createMany: {
            data: cartData.items.map(item => ({
              productId: item.product.id,
              name: item.product.name,
              mrp: item.product.mrp,
              discount: item.product.discount,
              quantity: item.itemCount,
              imageUrl: item.product.imageUrls?.[0]
            }))
          }
        }
      }
    });
    if (order) {
      await inventoryGrpcClientWrapper.clearUserCart(userId);
    }
    return { success: true, message: "Order created successfully" };
  }

  updateOrder = async (orderId: string, input: IUpdateOrderInput): Promise<IApiResponse<void>> => {
    if (!orderId) {
      throw new CustomError("Order id is required", 400);
    }
    await prismaClient.order.update({
      where: {
        id: orderId
      },
      data: {
        orderStatus: input.orderStatus,
        paymentStatus: input.paymentStatus,
        paymentType: input.paymentType,
        deliveredAt: input.deliveredAt ? new Date(input.deliveredAt) : undefined
      }
    });
    return { success: true, message: "Order updated successfully" };
  }

  getOrderById = async (orderId: string): Promise<IApiResponse<IOrderByIdResponse>> => {
    if (!orderId) {
      throw new CustomError("Order id is required", 400);
    }
    const order = await prismaClient.order.findUnique({
      where: { id: orderId },
      include: {
        products: true
      }
    });
    if (!order) {
      throw new CustomError("Order not found", 404);
    }
    // generate the s3 image url from the imageUrl of product
    return {
      success: true,
      message: "Order details fetched successfully",
      data: order
    };
  }

  getAllOrders = async (userId: string, paginatedInput: IPaginatedInput): Promise<IApiResponse<IOrderByIdResponse[]>> => {
    const [orders, totalCount] = await Promise.all([
      prismaClient.order.findMany({
        where: {
          userId
        },
        include: {
          products: true
        },
        skip: (paginatedInput.page - 1) * paginatedInput.limit,
        take: paginatedInput.limit
      }),
      prismaClient.order.count({ where: { userId } })
    ]);

    return {
      success: true,
      message: "Orders list fetched successfully...",
      data: orders,
      pagination: {
        page: paginatedInput.page,
        limit: paginatedInput.limit,
        total: totalCount,
        maxPages: Math.ceil(totalCount / paginatedInput.limit)
      }
    }
  }
}

export default new OrderServices();
