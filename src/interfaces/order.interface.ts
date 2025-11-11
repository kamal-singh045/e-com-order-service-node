import { OrderStatus, PaymentStatus, PaymentType } from "@prisma/client";

// grpc
interface ICartProductGrpc {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  imageUrls: string[];
  isActive: boolean;
  mrp: number;
  discount: number;
  quantity: number;
  availableStock: number;
  unit: string;
}

interface CartItemGrpcResponse {
  id: string;
  itemCount: number;
  product: ICartProductGrpc;
}

// IGetCartGrpcResponse
export interface IGetCartGrpcResponse {
  totalMrp: number;
  totalPrice: number;
  items: CartItemGrpcResponse[];
}

// IClearCartGrpcResponse
export interface IClearCartGrpcResponse {
  success: boolean;
  message: string;
}

// IUpdateOrderInput
export interface IUpdateOrderInput {
  orderStatus?: OrderStatus;
  paymentStatus?: PaymentStatus;
  paymentType?: PaymentType;
  deliveredAt?: string;
}

// IOrderByIdResponse
interface IOrderedProduct {
  id: string;
  productId: string;
  name: string;
  mrp: number;
  discount: number;
  quantity: number;
  imageUrl?: string | null;
}

export interface IOrderByIdResponse {
  id: string;
  totalMrp: number;
  totalPrice: number;
  paymentType: PaymentType | null;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveredAt: Date | null;
  products: IOrderedProduct[];
  createdAt: Date;
  updatedAt: Date;
}
