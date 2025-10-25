const express = require('express');
const cors = require('cors');

const environment = require('./config/environment');
const pool = require('./config/mysql');
const MySqlOrderRepository = require('./infrastructure/repositories/mysqlOrderRepository');
const systemClock = require('./infrastructure/time/systemClock');
const CreateOrder = require('./application/use-cases/createOrder');
const ListOrders = require('./application/use-cases/listOrders');
const DeleteOrder = require('./application/use-cases/deleteOrder');
const OrderController = require('./interfaces/http/controllers/orderController');
const createOrderRouter = require('./interfaces/http/routes/orderRoutes');
const errorHandler = require('./interfaces/http/middlewares/errorHandler');
const notFoundHandler = require('./interfaces/http/middlewares/notFoundHandler');

const bootstrap = () => {
  const app = express();

  app.use(cors({ origin: environment.server.corsOrigins }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const orderRepository = new MySqlOrderRepository(pool);
  const createOrder = new CreateOrder({ orderRepository, clock: systemClock });
  const listOrders = new ListOrders({ orderRepository });
  const deleteOrder = new DeleteOrder({ orderRepository });

  const orderController = new OrderController({ createOrder, listOrders, deleteOrder });

  app.use('/api/orders', createOrderRouter(orderController));

  app.use(notFoundHandler);
  app.use(errorHandler);

  const { port, host } = environment.server;
  app.listen(port, host, () => {
    // eslint-disable-next-line no-console
    console.log(`🚀 Stars Cafe API is running on http://${host}:${port}`);
  });

  return app;
};

if (require.main === module) {
  bootstrap();
}

module.exports = bootstrap;
