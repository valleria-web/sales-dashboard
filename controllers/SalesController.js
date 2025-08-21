import SalesRepository from "../dataAccess/SalesRepository.js";
import TotalSales from "../reports/TotalSales.js";
import SalesByProduct from "../reports/SalesByProduct.js";
import SalesByClient from "../reports/SalesByClient.js";
import SalesByRangeAnalitics from "../reports/SalesByRangeAnalitics.js";

const repo = new SalesRepository();

export default class SalesController {
  static async getAllSales(req, res) {
    try {
      const sales = await repo.getAllSales();

      const { startDate, endDate } = req.query;

      let filteredSales = sales;

      if (startDate && endDate) {
        filteredSales = SalesByRangeAnalitics.filterSalesByRange(
          sales,
          new Date(startDate),
          new Date(endDate)
        );
      }

      const totalSales = TotalSales.execute(filteredSales);
      const topProducts = SalesByProduct.execute(filteredSales);
      const topClients = SalesByClient.execute(filteredSales);

      res.json({
        totalSales,
        sales: filteredSales.map((s) => s.getData()),
        topProducts,
        topClients,
      });
    } catch (error) {
      console.error("Error en SalesController:", error);
      res.status(500).json({ error: "Error al obtener ventas" });
    }
  }
}

function normalizeRange(startDateStr, endDateStr) {
  const start = new Date(startDateStr);
  start.setHours(0, 0, 0, 0); 

  const end = new Date(endDateStr);
  end.setHours(23, 59, 59, 999); 

  return [start, end];
}
