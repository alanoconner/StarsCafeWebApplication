class OrderController {
  constructor({ createOrder, listOrders, deleteOrder }) {
    this.createOrder = createOrder;
    this.listOrders = listOrders;
    this.deleteOrder = deleteOrder;

    this.create = this.create.bind(this);
    this.index = this.index.bind(this);
    this.remove = this.remove.bind(this);
  }

  async create(req, res, next) {
    try {
      const { orderId, place, totalPrice, items } = req.body;
      const createdOrders = await this.createOrder.execute({ orderId, place, totalPrice, items });
      res.status(201).json({
        message: 'Order created successfully',
        orders: createdOrders,
      });
    } catch (error) {
      next(error);
    }
  }

  async index(_req, res, next) {
    try {
      const orders = await this.listOrders.execute();
      res.json({ orders });
    } catch (error) {
      next(error);
    }
  }

  async remove(req, res, next) {
    try {
      const { id, orderTime } = req.params;
      const result = await this.deleteOrder.execute({ id, orderTime });
      res.json({
        message: 'Order deleted successfully',
        order: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OrderController;
