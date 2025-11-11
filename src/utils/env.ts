import { cleanEnv, str } from "envalid";

export const env = cleanEnv(process.env, {
  PORT: str({ default: "8083" }),
  POSTGRES_HOST: str({ default: "localhost" }),
  POSTGRES_PORT: str({ default: "5432" }),
  POSTGRES_USER: str(),
  POSTGRES_PASSWORD: str(),
  POSTGRES_DB: str(),
  // grpc url
  INVENTORY_SERVICE_URL: str({
    default: "inventory-service:50051",
    desc: "Inventory Service GRPC URL",
  }),
  GRPC_PORT: str({ default: "50051" }),
});

export default env;
