import { add, subtract, product, divide } from "./EsMaths.mjs";

let [a, b] = [6, 4];

console.log("The sum of a and b: " + add(a, b));
console.log("The subtraction of b from a: " + subtract(a, b));
console.log("The product of a and b: " + product(a, b));
console.log("The division of a and b: " + divide(a, b));
