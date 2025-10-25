class ListOrders {
  constructor({ orderRepository }) {
    this.orderRepository = orderRepository;
  }

  async execute() {
    const orders = await this.orderRepository.findAll();
    return orders.map((order) => ({
      id: order.id,
      orderId: order.orderId,
      itemName: order.itemName,
      temp: order.temp,
      size: order.size,
      quantity: order.quantity,
      totalPrice: order.totalPrice,
      price: order.price,
      place: order.place,
      orderTime: order.orderTime,
    }));
  }
}

module.exports = ListOrders;
