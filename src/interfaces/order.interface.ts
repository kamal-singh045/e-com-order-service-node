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
