// reports/SalesByClient.js

export default class SalesByClient {
  static execute(sales) {
    const clientCounts = new Map();

    sales.forEach(sale => {
      const key = sale.client.email;
      const current = clientCounts.get(key) || { ...sale.client.getData(), purchases: 0 };
      current.purchases += 1;
      clientCounts.set(key, current);
    });

    return Array.from(clientCounts.values())
      .sort((a, b) => b.purchases - a.purchases)
      .slice(0, 10);
  }
}
