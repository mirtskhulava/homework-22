const student = {
  name: "Gvantsa",
  age: 23,
  grades: [89, 70, 65, 99],

  getAverageGrade() {
    const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
    return sum / this.grades.length;
  },

  isPassed() {
    return this.getAverageGrade() > 60;
  },
};

const avg = student.getAverageGrade();
console.log(avg);

const passed = student.isPassed();
console.log(passed);

const users = [
  { id: 1, name: "ana", active: true },
  { id: 2, name: "giorgi", active: false },
  { id: 3, name: "mari", active: true },
  { id: 4, name: "luka", active: false },
];

const activeUsers = users.filter((user) => user.active);

console.log(activeUsers);

const userNames = users.map((user) => user.name);

console.log(userNames);

const products = [
  { name: "Mouse", price: 25, quantity: 5 },
  { name: "Keyboard", price: 75, quantity: 3 },
  { name: "Monitor", price: 300, quantity: 1 },
];

const productsWithTotal = products.map((product) => {
  return {
    product,
    total: product.price * product.quantity,
  };
});

console.log(productsWithTotal);

const filteredProducts = productsWithTotal.filter(
  (product) => product.total > 100
);

console.log(filteredProducts);

productsWithTotal.forEach((product) => {
  console.log(`Product: ${product.name}, total price: ${product.total} units`);
});
