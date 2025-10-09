// reports/TotalSales.js

export default class TotalSales {
  static execute(sales) {
    return sales.reduce((sum, sale) => sum + sale.getTotal(), 0);
  }
}
