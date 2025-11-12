import Product from "./product";

interface DiscountedProduct{
    applyDiscount(discount: number): void;
}

export default class DigitalProduct extends Product implements DiscountedProduct {
    fileSize: number;

    constructor(sku: string, name: string, price: number, fileSize: number) {
        super(sku,name,price);
        this.fileSize = fileSize;
    }

    applyDiscount(discountRate: number): void {
        this.price = Number((this.price * (1-discountRate)).toFixed(2))
    }

    getPriceWithTax(): number {
        return this.price;
    }
}
  