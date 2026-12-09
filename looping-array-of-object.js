const product = [
  { name: "indomie", price: 3100 },
  { name: "pepsodent", price: 19000 },
];

product[0]; // {'indomie', price:3100}
product[0].name; // indomie
product[0].price; // 3100

for (let i = 0; i < product.length; i++) {
  console.log(product[i].name);
  console.log(product[i].price);
}

for (let products of product) {
  console.log(products.name);
  console.log(products.price);
}
product.forEach((product) => {
  console.log(product.name);
  console.log(product.price);
});
