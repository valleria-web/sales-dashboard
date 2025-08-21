// dataAccess/SalesRepository.js
import SaleModel from "../database/schemas/SaleSchema.js";
import EnumProductType from "../models/EnumProductType.js";
import Sale from "../models/Sale.js";
import Product from "../models/Product.js";
import Client from "../models/Client.js";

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

export default class SalesRepository {
  async getAllSales() {
    const rawSales = await SaleModel.find();

    return rawSales.map((raw) => {
      const client = new Client(raw.client.name, raw.client.email);

      const products = raw.products.map(
        (p) => new Product(toEnumType(p.type), p.name, p.price)
      );

      const sale = new Sale(products, client);
      sale.date = raw.date;
      return sale;
    });
  }
}
