const calcularTotal = (cliente, descuento, ...precios) => {
  const subtotal = precios.reduce(
    (acumulador, precio) => acumulador + precio,
    0,
  );
  const total = subtotal * (1 - descuento);
  return `Total de la compra para ${cliente} con ${descuento * 100}% de dcto: $${total}`;
};

// const calcularTotal = function (cliente, descuento, ...precios) {
//   const subtotal = precios.reduce(function (acumulador, precio) {
//     return acumulador + precio;
//   }, 0);
//   const total = subtotal * (1 - descuento);
//   return `Total de la compra para ${cliente}: $${total}`;
// };

console.log(calcularTotal('Sofía', 0.1, 1000, 2000, 3000));
console.log(calcularTotal('Juan', 0.2, 10000, 20000, 300000));
console.log(calcularTotal('Pepe', 0.05, 1000, 1000, 1500));
console.log(calcularTotal('Ale', 0.15, 10000, 20000, 30000));

// Callback en setTimeout
setTimeout(function () {
  console.log('Me atrasé...');
}, 1000);
