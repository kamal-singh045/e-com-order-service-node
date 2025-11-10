export interface IOrderProductInput {
  inventoryId: string;
  name: string;
  mrp: number;
  price: number;
  quantity: number;
  totalPrice: number;
}

export interface IOrderInput {
  products: IOrderProductInput[];
  totalMrp: number;
  totalPrice: number;
}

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

export interface IGetCartGrpcResponse {
  totalMrp: number;
  totalPrice: number;
  items: CartItemGrpcResponse[];
}

export interface IClearCartGrpcResponse {
  success: boolean;
  message: string;
}
