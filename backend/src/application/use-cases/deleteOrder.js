class DeleteOrder {
  constructor({ orderRepository }) {
    this.orderRepository = orderRepository;
  }

  async execute({ id, orderTime }) {
    if (!id) {
      throw new Error('id is required to delete an order');
    }

    if (!orderTime) {
      throw new Error('orderTime is required to delete an order');
    }

    const deleted = await this.orderRepository.deleteByIdAndTime(id, orderTime);

    if (!deleted) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      throw error;
    }

    return { id, orderTime };
  }
}

module.exports = DeleteOrder;
