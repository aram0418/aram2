var fs = require('fs');
var path = require('path');

var ordersFile = path.join(__dirname, '..', 'data', 'orders.json');

function readOrders() {
  try {
    var data = fs.readFileSync(ordersFile, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeOrders(orders) {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
}

function createOrder(order) {
  var orders = readOrders();
  var now = new Date().toISOString();
  var newOrder = {
    id: order.id || Date.now().toString(),
    customerName: order.customerName || '',
    designDetails: order.designDetails || '',
    status: order.status || 'pending',
    createdAt: now,
    updatedAt: now
  };
  orders.push(newOrder);
  writeOrders(orders);
  return newOrder;
}

module.exports = {
  readOrders: readOrders,
  writeOrders: writeOrders,
  createOrder: createOrder
};
