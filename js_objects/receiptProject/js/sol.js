const receipts = [
  {
    orderId: "ORD1001",
    customer: { firstname: "Alice", lastname: "Johnson" },
    items: [
      { name: "Wireless Mouse", price: 25.99, quantity: 1 },
      { name: "Keyboard", price: 49.99, quantity: 1 }
    ],
    payment: { method: "Credit Card", status: "Paid" }
  },
  {
    orderId: "ORD1002",
    customer: { firstname: "Bob", lastname: "Smith" },
    items: [
      { name: "Running Shoes", price: 89.99, quantity: 1 },
      { name: "Socks Pack", price: 12.99, quantity: 2 }
    ],
    payment: { method: "PayPal", status: "Paid" }
  },
  {
    orderId: "ORD1003",
    customer: { firstname: "Carla", lastname: "Nguyen" },
    items: [
      { name: "Bluetooth Headphones", price: 59.99, quantity: 1 }
    ],
    payment: { method: "Credit Card", status: "Pending" }
  },
  {
    orderId: "ORD1004",
    customer: { firstname: "David", lastname: "Lee" },
    items: [
      { name: "Gaming Chair", price: 199.99, quantity: 1 },
      { name: "Desk Mat", price: 24.99, quantity: 1 }
    ],
    payment: { method: "Apple Pay", status: "Paid" }
  },
  {
    orderId: "ORD1005",
    customer: { firstname: "Ella", lastname: "Brown" },
    items: [
      { name: "Smartwatch", price: 149.99, quantity: 1 }
    ],
    payment: { method: "Credit Card", status: "Failed" }
  },
  {
    orderId: "ORD1006",
    customer: { firstname: "Felix", lastname: "Martinez" },
    items: [
      { name: "Coffee Maker", price: 79.99, quantity: 1 },
      { name: "Coffee Beans", price: 15.99, quantity: 2 }
    ],
    payment: { method: "Debit Card", status: "Paid" }
  },
  {
    orderId: "ORD1007",
    customer: { firstname: "Grace", lastname: "Hughes" },
    items: [
      { name: "Yoga Mat", price: 39.99, quantity: 1 }
    ],
    payment: { method: "PayPal", status: "Paid" }
  },
  {
    orderId: "ORD1008",
    customer: { firstname: "Henry", lastname: "Klein" },
    items: [
      { name: "LED Monitor", price: 189.99, quantity: 1 },
      { name: "HDMI Cable", price: 9.99, quantity: 2 }
    ],
    payment: { method: "Credit Card", status: "Paid" }
  },
  {
    orderId: "ORD1009",
    customer: { firstname: "Ivy", lastname: "Peterson" },
    items: [
      { name: "Book: JavaScript Basics", price: 29.99, quantity: 1 },
      { name: "Notebook", price: 4.99, quantity: 3 }
    ],
    payment: { method: "Gift Card", status: "Paid" }
  },
  {
    orderId: "ORD1010",
    customer: { firstname: "Jack", lastname: "Reed" },
    items: [
      { name: "Wireless Charger", price: 19.99, quantity: 2 }
    ],
    payment: { method: "Apple Pay", status: "Paid" }
  },
  {
    orderId: "ORD1011",
    customer: { firstname: "Kara", lastname: "Lopez" },
    items: [
      { name: "Phone Case", price: 14.99, quantity: 1 },
      { name: "Screen Protector", price: 9.99, quantity: 2 }
    ],
    payment: { method: "Credit Card", status: "Pending" }
  },
  {
    orderId: "ORD1012",
    customer: { firstname: "Leo", lastname: "Torres" },
    items: [
      { name: "Bluetooth Speaker", price: 59.99, quantity: 1 }
    ],
    payment: { method: "PayPal", status: "Paid" }
  },
  {
    orderId: "ORD1013",
    customer: { firstname: "Maya", lastname: "Singh" },
    items: [
      { name: "Instant Camera", price: 99.99, quantity: 1 },
      { name: "Film Pack", price: 19.99, quantity: 2 }
    ],
    payment: { method: "Debit Card", status: "Paid" }
  },
  {
    orderId: "ORD1014",
    customer: { firstname: "Noah", lastname: "Anderson" },
    items: [
      { name: "USB-C Hub", price: 34.99, quantity: 1 },
      { name: "External SSD", price: 129.99, quantity: 1 }
    ],
    payment: { method: "Credit Card", status: "Paid" }
  },
  {
    orderId: "ORD1015",
    customer: { firstname: "Olivia", lastname: "Gomez" },
    items: [
      { name: "Hair Dryer", price: 49.99, quantity: 1 }
    ],
    payment: { method: "PayPal", status: "Refunded" }
  },
  {
    orderId: "ORD1016",
    customer: { firstname: "Paul", lastname: "Young" },
    items: [
      { name: "Electric Toothbrush", price: 69.99, quantity: 1 },
      { name: "Brush Heads", price: 19.99, quantity: 2 }
    ],
    payment: { method: "Credit Card", status: "Paid" }
  },
  {
    orderId: "ORD1017",
    customer: { firstname: "Quinn", lastname: "Baker" },
    items: [
      { name: "Water Bottle", price: 24.99, quantity: 1 },
      { name: "Gym Bag", price: 59.99, quantity: 1 }
    ],
    payment: { method: "Google Pay", status: "Paid" }
  },
  {
    orderId: "ORD1018",
    customer: { firstname: "Rita", lastname: "Cooper" },
    items: [
      { name: "E-book Reader", price: 129.99, quantity: 1 }
    ],
    payment: { method: "Debit Card", status: "Pending" }
  },
  {
    orderId: "ORD1019",
    customer: { firstname: "Sam", lastname: "Brooks" },
    items: [
      { name: "Desk Lamp", price: 39.99, quantity: 1 },
      { name: "Notebook Set", price: 14.99, quantity: 2 }
    ],
    payment: { method: "Credit Card", status: "Paid" }
  },
  {
    orderId: "ORD1020",
    customer: { firstname: "Tina", lastname: "Diaz" },
    items: [
      { name: "Backpack", price: 79.99, quantity: 1 },
      { name: "Water Bottle", price: 19.99, quantity: 1 }
    ],
    payment: { method: "PayPal", status: "Paid" }
  }
];


// Create table
const table = document.createElement("table");
table.className = "table"

// Create table header row 
const headerRow = document.createElement("tr");

// Create orderID header
const orderIDHeaderCell = document.createElement("th");
orderIDHeaderCell.textContent = "Order ID";
orderIDHeaderCell.className = "table-header"
headerRow.appendChild(orderIDHeaderCell);

// Create customer first Name
const firstNameHeaderCell = document.createElement("th");
firstNameHeaderCell.textContent = "First Name";
firstNameHeaderCell.className = "table-header"
headerRow.appendChild(firstNameHeaderCell);

// Create customer last name 
const lastNameHeaderCell = document.createElement("th");
lastNameHeaderCell.textContent = "Last Name";
lastNameHeaderCell.className = "table-header"
headerRow.appendChild(lastNameHeaderCell);

// Create Status
const statusNameHeaderCell = document.createElement("th");
statusNameHeaderCell.textContent = "Status";
statusNameHeaderCell.className = "table-header";
headerRow.appendChild(statusNameHeaderCell);

// Create Cost header
const costNameHeaderCell = document.createElement("th");
costNameHeaderCell.textContent = "Cost";
costNameHeaderCell.className = "table-header";
headerRow.appendChild(costNameHeaderCell);


table.appendChild(headerRow);

// Start of editing
for (const receipt of receipts) {
  const row = document.createElement("tr");
  // Get OrderID
  const orderIDCell = document.createElement("td");
  // Change this
  orderIDCell.textContent = receipt["orderId"];
  row.appendChild(orderIDCell);

  // Get FirstName
  const firstNameCell = document.createElement("td");
  
  // Change this
  firstNameCell.textContent = receipt["customer"]["firstname"];
  row.appendChild(firstNameCell);

  // Get LastName
  const lastNameCell = document.createElement("td");
  // Change this
  lastNameCell.textContent = receipt["customer"]["lastname"];
  row.appendChild(lastNameCell);



  // Get Status
  const statusCell = document.createElement("td");
  // Change this
  const statusBubbleDiv = document.createElement("div");
  console.log(receipt);
  console.log(receipt["payment"]["status"]);
  statusBubbleDiv.className = "status-bubble-" + receipt["payment"]["status"];
  statusBubbleDiv.textContent = receipt["payment"]["status"];
  
  statusCell.appendChild(statusBubbleDiv);
  row.appendChild(statusCell);

  // Get Cost
  const costCell = document.createElement("td");
  //change this
  let cost = 0;
  for (const item of receipt["items"]) {
    cost = cost + item["price"];
  }
  costCell.textContent = "$" + parseFloat(cost.toFixed(2));
  row.appendChild(costCell);

  // Append to table
  table.appendChild(row);
}


document.getElementById("receipt-table").appendChild(table);


// Change
document.getElementById("total-profits-value").textContent = "$" + getTotalProfits();

function getTotalProfits() {
  let profits = 0;
  receipts.forEach((receipt) => {
    if (receipt["payment"]["status"] === "Paid") {
      profits = profits + getCost(receipt["items"]);
    } else if (receipt["payment"]["status"] === "Refunded") {
      profits = profits - getCost(receipt["items"]);
    }
  })
  return profits;
}

function getCost(items) {
  let cost = 0;
  for (const item of items) {
    cost = cost + item["price"];
  }
  return cost;
}




