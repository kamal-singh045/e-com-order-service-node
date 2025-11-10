import CustomError from "../utils/error/CustomError.js";
import { inventoryGrpcClientWrapper } from "../utils/grpc/inventory.grpc.js";
import prismaClient from "../utils/lib/prismaClient.js";
class OrderServices {
  createOrder = async (userId: string): Promise<string> => {
    const cartData = await inventoryGrpcClientWrapper.getUserCart(userId);
    console.log({ cartData });
    if (!cartData.totalMrp || !cartData.totalPrice || !cartData.items.length) {
      throw new CustomError("Cart is empty", 400);
    }
    // else create order for this user
    const order = await prismaClient.order.create({
      data: {
        userId,
        totalMrp: cartData.totalMrp,
        totalPrice: cartData.totalPrice,
        products: {
          createMany: {
            data: cartData.items.map(item => ({
              productId: item.product.id,
              name: item.product.name,
              mrp: item.product.mrp,
              discount: item.product.discount,
              quantity: item.itemCount
            }))
          }
        }
      }
    });
    console.log({ order });
    if (order) {
      await inventoryGrpcClientWrapper.clearUserCart(userId);
    }
    return "Order is created Successfully";
  }
}

export default new OrderServices();
