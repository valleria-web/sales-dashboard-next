export default class SalesByProduct {
  static execute(sales) {
    const productCounts = new Map();

    sales.forEach(sale => {
      sale.products.forEach(product => {
        const key = product.name;
        const current = productCounts.get(key) || { ...product.getData(), quantity: 0 };
        current.quantity += 1;
        productCounts.set(key, current);
      });
    });

    return Array.from(productCounts.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10);
  }
}
