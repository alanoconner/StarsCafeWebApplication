const OrderRepository = require('../../domain/repositories/orderRepository');
const Order = require('../../domain/models/order');

class MySqlOrderRepository extends OrderRepository {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async createMany(orders) {
    if (!Array.isArray(orders) || orders.length === 0) {
      throw new Error('At least one order must be provided');
    }

    const connection = await this.pool.getConnection();

    try {
      await connection.beginTransaction();

      const insertQuery = `
        INSERT INTO orderList
          (Id, OrderId, ItemName, Temp, Size, Quantity, TotalPrice, Price, Place, OrderTime)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const createdOrders = [];

      for (const order of orders) {
        const payload = order instanceof Order ? order : new Order(order);
        await connection.execute(insertQuery, [
          payload.id,
          payload.orderId,
          payload.itemName,
          payload.temp,
          payload.size,
          payload.quantity,
          payload.totalPrice,
          payload.price,
          payload.place,
          payload.orderTime,
        ]);
        createdOrders.push(payload);
      }

      await connection.commit();
      return createdOrders;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async findAll() {
    const [rows] = await this.pool.execute(
      'SELECT Id, OrderId, ItemName, Temp, Size, Quantity, TotalPrice, Price, Place, OrderTime FROM orderList ORDER BY OrderTime DESC'
    );

    return rows.map((row) =>
      new Order({
        id: row.Id,
        orderId: row.OrderId,
        itemName: row.ItemName,
        temp: row.Temp,
        size: row.Size,
        quantity: row.Quantity,
        totalPrice: row.TotalPrice,
        price: row.Price,
        place: row.Place,
        orderTime: row.OrderTime,
      })
    );
  }

  async deleteByIdAndTime(id, orderTime) {
    const [result] = await this.pool.execute(
      'DELETE FROM orderList WHERE Id = ? AND OrderTime = ?',
      [id, orderTime]
    );

    return result.affectedRows > 0;
  }
}

module.exports = MySqlOrderRepository;
