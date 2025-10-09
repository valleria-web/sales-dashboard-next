import { getMockData } from "../db.js";
import EnumProductType from "../models/EnumProductType.js";
import Sale from "../models/Sale.js";
import Product from "../models/Product.js";
import Client from "../models/Client.js";

/**
 * Convierte string a EnumProductType
 */
function toEnumType(type) {
  switch (type.toLowerCase()) {
    case "laptop":
      return EnumProductType.LAPTOP;
    case "smartphone":
      return EnumProductType.SMARTPHONE;
    case "tablet":
      return EnumProductType.TABLET;
    default:
      return EnumProductType.OTHER;
  }
}

/**
 * Repositorio de ventas usando datos simulados
 */
export default class SalesRepository {
  async getAllSales() {
    const { sales, clients, products } = getMockData();

    // Mapear las ventas del mock
    return sales.map((s) => {
      const clientData = clients.find((c) => c.id === s.clientId);
      const client = new Client(clientData.name, clientData.email);

      const productData = products.find((p) => p.id === s.productId);
      const product = new Product(
        toEnumType(productData.type),
        productData.name,
        productData.price
      );

      const sale = new Sale([product], client);
      sale.date = s.date;
      sale.total = s.total;
      return sale;
    });
  }
}
