const orders = [
  {
    orderId: 101,
    customerName: "Alice",
    isDelivered: true,
    items: [
      {
        name: "Laptop",
        price: 800,
        quantity: 1,
      },
      { name: "Mouse", price: 20, quantity: 2 },
    ],
  },
  {
    orderId: 102,
    customerName: "Bob",
    isDelivered: true,
    items: [
      {
        name: "Keyboard",
        price: 50,
        quantity: 1,
      },
      { name: "Monitor", price: 300, quantity: 1 },
    ],
  },
  {
    orderId: 103,
    customerName: "Charlie",
    isDelivered: false,
    items: [
      {
        name: "USB",
        price: 300,
        quantity: 5,
      },
    ],
  },
  {
    orderId: 104,
    customerName: "Junard",
    isDelivered: true,
    items: [
      {
        name: "Mobile Phone",
        price: 200,
        quantity: 10,
      },
      { name: "Monitor", price: 300, quantity: 2 },
    ],
  },
  {
    orderId: 105,
    customerName: "Paul",
    isDelivered: false,
    items: [
      {
        name: "Headset",
        price: 60,
        quantity: 1,
      },
    ],
  },
];

let _morePrice = [];
let revenue = 0;
let expensiveItemPrice = 0;
let expensiveItem;

console.log("======================================");
console.log("                ITEMS");
console.log("======================================");
console.log(`--------------------------------------`);

orders.forEach((order) => {
  let id = order.orderId;
  let customerName = order.customerName;
  let items = order.items;
  let isDelivered = order.isDelivered;

  items.forEach((item) => {
    let orderPrice = item.price;
    let orderQuantity = item.quantity;
    let itemName = item.name;

    if (isDelivered) {
      let orderTotal = orderPrice * orderQuantity;
      revenue += orderTotal;
    }

    let totalItemPrice = orderPrice * orderQuantity;
    // Most Expensive Item Bought
    if (totalItemPrice < expensiveItemPrice) {
      expensiveItemPrice;
      expensiveItem;
    } else {
      expensiveItemPrice = totalItemPrice;
      expensiveItem = itemName;
    }

    let morePrice = _morePrice.find((d) => d.orderId === id);

    // More than 500 Dollar item
    if (morePrice) {
      morePrice.totalPrice += totalItemPrice;
    } else {
      _morePrice.push({
        orderId: id,
        customerName: customerName,
        totalPrice: totalItemPrice,
      });
    }
  });

  let itemPerId = orders.find((d) => d.orderId === id);

  if (itemPerId) {
    console.log(`User ID = ${id}     `);
    items.forEach((itemId) => {
      console.log(`  ------------------------------------`);
      console.log(`   - Item name = ${itemId.name}`);
      console.log(`   - Item price = ${itemId.price}`);
      console.log(`   - Order quantity = ${itemId.quantity}`);
    });
    console.log(`--------------------------------------`);
  }
});

//Expensive Item bought and Item more than 500 Dollar

console.log("");
console.log("");

console.log("======================================");
console.log(`TOTAL PRICE OF DELIVERED ITEMS: $${revenue}`);
console.log("======================================");
console.log("");

console.log(`THE MOST EXPENSIVE ORDER:`);
console.log(`   - Item Name: ${expensiveItem}`);
console.log(`   - Total Price: $${expensiveItemPrice}`);
console.log("");
console.log("======================================");
console.log("======================================");
console.log("");
console.log("");
console.log("======================================");
console.log(`           ORDERS ABOVE $500:`);
console.log("======================================");

for (let i = 0; i < _morePrice.length; i++) {
  if (_morePrice[i].totalPrice > 500) {
    console.log(`--------------------------------------`);
    console.log(
      `   - Order ${_morePrice[i].orderId} by ${_morePrice[i].customerName} - Total: $${_morePrice[i].totalPrice}`,
    );
  }
}
