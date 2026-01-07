//Задание 1 — Типизация функции с несколькими параметрами

function calculateTotal(
  price: number,
  quantity: number,
  discount: number = 0
): number {
  const total = price * quantity;
  return total - total * discount;
}

// пример
console.log(calculateTotal(58, 3));

//Задание 2 — Union типы

let id: string | number;
function displayId(id: string | number): void {
  if (typeof id === "string") {
    console.log("ID:", id.toLocaleUpperCase());
  } else {
    console.log("ID:", id * 10);
  }
}
// пример
displayId("dhr");
displayId(8);

//Задание 3 — Массив объектов + фильтрация

type OrderStatus = "pending" | "shipped" | "delivered";

interface Order {
  orderId: string;
  amount: number;
  status: OrderStatus;
}

const orders: Order[] = [
  { orderId: "A1", amount: 148, status: "pending" },
  { orderId: "B2", amount: 307, status: "shipped" },
  { orderId: "C9", amount: 208, status: "delivered" },
  { orderId: "D7", amount: 205, status: "pending" },
];

function filterOrderByStatus(orders: Order[], status: OrderStatus): Order[] {
  return orders.filter((order) => order.status === status);
}

// пример
console.log(filterOrderByStatus(orders, "pending"));

//Задание 4 — Кортеж + обновление объекта

type ProductInfo = [string, number, number];
// [название, цена, изменение количества]

function updateStock(
  inventory: Record<string, number>,
  productInfo: ProductInfo
): Record<string, number> {
  const [name, quantityChange] = productInfo;

  inventory[name] = (inventory[name] ?? 0) + quantityChange;

  return inventory;
}

// пример

const inventory = { boots: 4, sneakers: 3 };
const productInfo: ProductInfo = ["boots", 1485, 6];

console.log(updateStock(inventory, productInfo));
