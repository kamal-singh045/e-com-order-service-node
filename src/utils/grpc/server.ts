// when order service will work as grpc server
import * as grpc from "@grpc/grpc-js";
import env from "../env.js";

const startGrpcServer = () => {
  const server = new grpc.Server();


  server.bindAsync(
    `0.0.0.0:${env.GRPC_PORT}`,
    grpc.ServerCredentials.createInsecure(),
    (error, port) => {
      if (error) {
        console.error('Failed to start gRPC server', error);
      } else {
        console.log(`gRPC server started on port ${port}`);
      }
    }
  );
}

export default startGrpcServer;
