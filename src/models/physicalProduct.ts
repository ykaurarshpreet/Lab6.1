import product from "./product";

export default class PhysicalProduct extends product {
    weight: number;

    constructor(name: string, price: number, sku: string, weight: number) {
        super(name,price,sku);
        this.weight = weight;
    }

      getPriceWithTax(): number {
        return this.price*1.10
    }

    get weight(): number {
        return this.weight;
    }

}