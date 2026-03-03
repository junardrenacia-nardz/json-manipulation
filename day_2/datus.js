const orders = [
  {
    orderId: 101,
    customerName: "Alice",
    isDelivered: true,
    items: [{ name: "Laptop", price: 800, quantity: 1 }],
  },

  {
    orderId: 102,
    customerName: "Bob",
    isDelivered: false,
    items: [
      { name: "Keyboard", price: 50, quantity: 1 },
      { name: "Monitor", price: 300, quantity: 2 },
    ],
  },

  {
    orderId: 103,
    customerName: "Charlie",
    isDelivered: true,
    items: [{ name: "USB Cable", price: 100, quantity: 5 }],
  },
];

let totalRevenue = 0;
let HighestValue = 0;
let highestOrder = 0;
let orderID = 0;
let CostName = 0;

let newarray = [];

for (let i = 0; i < orders.length; i++) {
  let orderItems = orders[i];
  let id = orders[i].orderId;
  let name = orders[i].customerName;

  if (orderItems.isDelivered) {
    //sorting ng delivered items
    // console.log(items);
    // kunin yung item price

    orderItems.items.forEach((item) => {
      //yung items diyan ay yung bawat dadanan ng for each mo
      let currentprice = item.price; //price ng lahat

      totalRevenue = totalRevenue + currentprice;

      let itemprice = item.price;
      let itemvalue = item.quantity;

      let totalValue = itemprice * itemvalue;

      if (totalValue > HighestValue) {
        //comparison pattern
        HighestValue = totalValue;
      }
    });
  }

  let total = 0;

  orderItems.items.forEach((item) => {
    // bawat items
    let itemprice = item.price;
    let itemvalue = item.quantity;

    total += itemprice * itemvalue; // cimputation natin
  });

  if (total > 500) {
    /// guard clause
    highestOrder = total;
    newarray.push({ total: highestOrder, id: id, name: name });
  }
}

console.log("==============================================================");
console.log("=                                                            =");
console.log("=                    JSON MANIPULATION                       =");
console.log("=                                                            =");
console.log("==============================================================");
console.log("==============================================================");
console.log(
  "The Total Revenue for the Delivered Products is: $" + totalRevenue,
); //total ng lahat ng na delivered
console.log("==============================================================");
console.log("The Product That has highest Value is: $" + HighestValue);
console.log("==============================================================");

newarray.forEach((orderItems) => {
  //displaying sa console

  orderID = orderItems.id;
  CostName = orderItems.name;
  total = orderItems.total;

  console.log(`Order ${orderID} by ${CostName} - Total: ${total}`);
});
console.log("==============================================================");
console.log(total);
