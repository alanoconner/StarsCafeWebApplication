const Order = require('../../domain/models/order');
const { formatTimestamp } = require('../services/timeFormatter');

class CreateOrder {
  constructor({ orderRepository, clock }) {
    this.orderRepository = orderRepository;
    this.clock = clock;
  }

  async execute({ orderId, place, totalPrice, items }) {
    if (!orderId) {
      throw new Error('orderId is required');
    }

    if (!place) {
      throw new Error('place is required');
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw new Error('At least one item is required to create an order');
    }

    const timestamp = formatTimestamp(this.clock.now());

    const orders = items.map((item) =>
      new Order({
        id: item.id,
        orderId,
        itemName: item.itemName || item.name,
        temp: item.temp,
        size: item.size,
        quantity: item.quantity,
        totalPrice,
        price: item.price,
        place,
        orderTime: timestamp,
      })
    );

    const createdOrders = await this.orderRepository.createMany(orders);
    return createdOrders.map((order) => ({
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

module.exports = CreateOrder;
