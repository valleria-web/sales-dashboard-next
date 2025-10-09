export default class SalesByRangeAnalitics {
  static filterSalesByRange(sales, startDate, endDate) {
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    return sales.filter((sale) => {
      const saleDate = new Date(sale.date);
      const inRange = saleDate >= startDate && saleDate <= endDate;

      return inRange;
    });
  }

  static getDateRange(sales) {
    if (!sales.length) return null;

    let min = new Date(sales[0].date);
    let max = new Date(sales[0].date);

    sales.forEach((sale) => {
      const saleDate = new Date(sale.date);
      if (saleDate < min) min = saleDate;
      if (saleDate > max) max = saleDate;
    });

    return { min, max };
  }
}
