class Order {
  constructor({
    id,
    orderId,
    itemName,
    temp,
    size,
    quantity,
    totalPrice,
    price,
    place,
    orderTime,
  }) {
    if (!orderId) {
      throw new Error('orderId is required');
    }

    if (!itemName) {
      throw new Error('itemName is required');
    }

    if (!place) {
      throw new Error('place is required');
    }

    if (!orderTime) {
      throw new Error('orderTime is required');
    }

    const parsedId = typeof id === 'number' ? id : Number.parseInt(id, 10);
    this.id = Number.isNaN(parsedId) ? null : parsedId;
    this.orderId = orderId;
    this.itemName = itemName;
    this.temp = temp || null;
    this.size = size || null;
    const parsedQuantity = typeof quantity === 'number' ? quantity : Number.parseInt(quantity, 10);
    const parsedTotalPrice = typeof totalPrice === 'number' ? totalPrice : Number.parseInt(totalPrice, 10);
    const parsedPrice = typeof price === 'number' ? price : Number.parseInt(price, 10);

    this.quantity = Number.isNaN(parsedQuantity) ? 0 : parsedQuantity;
    this.totalPrice = Number.isNaN(parsedTotalPrice) ? 0 : parsedTotalPrice;
    this.price = Number.isNaN(parsedPrice) ? 0 : parsedPrice;
    this.place = place;
    this.orderTime = orderTime;
  }
}

module.exports = Order;
