import { cleanEnv, str } from "envalid";

export const env = cleanEnv(process.env, {
  POSTGRES_HOST: str({ default: "localhost" }),
  POSTGRES_PORT: str({ default: "5432" }),
  POSTGRES_USER: str(),
  POSTGRES_PASSWORD: str(),
  POSTGRES_DB: str(),
  INVENTORY_SERVICE_URL: str({
    default: "http://localhost:8082",
    desc: "Inventory Service URL",
  }),
  GRPC_PORT: str({ default: "50051" }),
});

export default env;
