# Orders API

Base URL: `http://localhost:3000/api`

All responses are JSON encoded. Errors follow the structure `{ "message": string }` and include an HTTP status code.

## `GET /orders`

Returns the list of order line items ordered by the most recent timestamp.

**Response**
```json
{
  "orders": [
    {
      "id": 1,
      "orderId": "ORD-20230922-001",
      "itemName": "ベトナム ロブスタ",
      "temp": "hot",
      "size": "grand",
      "quantity": 2,
      "totalPrice": 600,
      "price": 300,
      "place": "takeout",
      "orderTime": "2023-09-22 10:33:12"
    }
  ]
}
```

## `POST /orders`

Creates a new order with one or more line items. The endpoint persists each item inside the `orderList` table within a transaction.

**Request body**
```json
{
  "orderId": "ORD-20230922-001",
  "place": "takeout",
  "totalPrice": 600,
  "items": [
    {
      "id": 1,
      "itemName": "ベトナム ロブスタ",
      "temp": "hot",
      "size": "grand",
      "quantity": 2,
      "price": 300
    }
  ]
}
```

**Response**
```json
{
  "message": "Order created successfully",
  "orders": [
    {
      "id": 1,
      "orderId": "ORD-20230922-001",
      "itemName": "ベトナム ロブスタ",
      "temp": "hot",
      "size": "grand",
      "quantity": 2,
      "totalPrice": 600,
      "price": 300,
      "place": "takeout",
      "orderTime": "2023-09-22 10:33:12"
    }
  ]
}
```

## `DELETE /orders/:id/:orderTime`

Removes a single order line item by its product identifier and timestamp. This mirrors the structure of the legacy API while still using parameterised SQL under the hood.

`orderTime` must be URL encoded (e.g. `2023-09-22%2010:33:12`).

**Response**
```json
{
  "message": "Order deleted successfully",
  "order": {
    "id": 1,
    "orderTime": "2023-09-22 10:33:12"
  }
}
```
