import Stack from "./models/Stack";
import DigitalProduct from "./models/digitalProduct";
import { calculateTax } from "./utils/taxCalculator";
import type Product from "./models/product";
import PhysicalProduct from "./models/physicalProduct";

const stack = new Stack<string>();
const physicalProduct = new PhysicalProduct('P20', 'Book', 20, 0.4);
const digitalProduct = new DigitalProduct('SKU456', 'E-Book', 20, 15);

const inventory: Product[] = [physicalProduct, digitalProduct];

for (const product of inventory) {
    console.log(product.displayDetails());
    console.log(`Final price with tax: $${product.getPriceWithTax().toFixed(2)}`);
    console.log(calculateTax(product));

stack.push('Apple');
stack.push('Pineapple');
stack.push('Grapes');
stack.push('Mango');

const removedFruit =stack.pop();
console.log(removedFruit);


const topItem = stack.peek();
console.log(topItem);


console.log(stack);
}