class OrderRepository {
  async createMany(orders) { // eslint-disable-line class-methods-use-this
    throw new Error('createMany method must be implemented by subclasses');
  }

  async findAll() { // eslint-disable-line class-methods-use-this
    throw new Error('findAll method must be implemented by subclasses');
  }

  async deleteByIdAndTime(id, orderTime) { // eslint-disable-line class-methods-use-this
    throw new Error('deleteByIdAndTime method must be implemented by subclasses');
  }
}

module.exports = OrderRepository;
