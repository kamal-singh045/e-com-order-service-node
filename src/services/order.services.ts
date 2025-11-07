class OrderServices {
  createOrder = async (userId: string) => {
    console.log("here we will get cart using grpc");
    return userId;
  }
}

export default new OrderServices();
