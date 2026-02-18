const calcularTotal = (cliente, descuento, ...precios) => {
  const subtotal = precios.reduce(
    (acumulador, precio) => acumulador + precio,
    0,
  );
  const dcto = descuento / 100;
  const total = subtotal * (1 - dcto);
  return `Total de la compra para ${cliente} con ${descuento}% de dcto: $${total}`;
};

// const calcularTotal = function (cliente, descuento, ...precios) {
//   const subtotal = precios.reduce(function (acumulador, precio) {
//     return acumulador + precio;
//   }, 0);
//   const total = subtotal * (1 - descuento);
//   return `Total de la compra para ${cliente}: $${total}`;
// };

console.log(calcularTotal('Sofía', 10, 1000, 2000, 3000));
console.log(calcularTotal('Juan', 20, 10000, 20000, 300000));
console.log(calcularTotal('Pepe', 5, 1000, 1000, 1500));
console.log(calcularTotal('Ale', 15, 10000, 20000, 30000));

// Callback en setTimeout
setTimeout(function () {
  console.log('Me atrasé...');
}, 1000);
