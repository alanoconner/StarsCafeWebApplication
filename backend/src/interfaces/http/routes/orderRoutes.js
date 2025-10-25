const express = require('express');

const createOrderRouter = (orderController) => {
  const router = express.Router();

  router.post('/', orderController.create);
  router.get('/', orderController.index);
  router.delete('/:id/:orderTime', orderController.remove);

  return router;
};

module.exports = createOrderRouter;
