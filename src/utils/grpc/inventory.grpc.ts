import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path, { resolve } from "path";
import env from "../env.js";

// Path to your proto file
const PROTO_PATH = path.resolve(__dirname, "../../../proto/inventory.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

// Load the proto definition
export const inventoryProto = grpc.loadPackageDefinition(packageDefinition).inventory as any;

// Create a gRPC client instance — this is the connection to Inventory service
const inventoryGrpcClient = new inventoryProto.InventoryService(
  env.INVENTORY_SERVICE_URL,
  grpc.credentials.createInsecure()
);

// Define client-side helper methods
export const inventoryGrpcClientWrapper = {
  getUserCart: async (userId: string) => {
    console.log("GRPC: calling user cart");
    return new Promise((resolve, reject) => {
      inventoryGrpcClient.GetUserCart({ userId }, (error: any, response: any) => {
        if (error) {
          console.error("GRPC: Error calling getUserCart:", error);
          reject(error);
        }
        console.log("GRPC: getUserCart response:", response);
        resolve(response);
      })
    })
  },
  clearUserCart: async (userId: string) => {
    console.log("GRPC: clearing user cart after placing order");
    return new Promise((resolve, reject) => {
      inventoryGrpcClient.ClearUserCart({ userId }, (error: any, response: any) => {
        if (error) {
          console.error("GRPC: Error calling clearUserCart:", error);
          reject(error);
        }
        console.log("GRPC: clearUserCart response:", response);
        resolve(response);
      })
    })
  }
}
