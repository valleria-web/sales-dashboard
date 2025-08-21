import { DashboardView } from "./dashboardview.js";

const dashboard = new DashboardView();

document.addEventListener("DOMContentLoaded", () => {
  loadData(); 

  const buttons = document.querySelectorAll("#range-buttons button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const range = btn.getAttribute("data-range");
      const { start, end } = getDateRange(range);
      loadData(start, end);
    });
  });
});

function getDateRange(range) {
  const today = new Date();
  let start, end;

  switch (range) {
    case "today":
      start = end = formatDate(today);
      break;

    case "yesterday":
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      start = end = formatDate(yesterday);
      break;

    case "1w":
      const oneWeekAgo = new Date(today);
      oneWeekAgo.setDate(today.getDate() - 7);
      start = formatDate(oneWeekAgo);
      end = formatDate(today);
      break;

    case "1m":
      const oneMonthAgo = new Date(today);
      oneMonthAgo.setMonth(today.getMonth() - 1);
      start = formatDate(oneMonthAgo);
      end = formatDate(today);
      break;

    case "1y":
      const oneYearAgo = new Date(today);
      oneYearAgo.setFullYear(today.getFullYear() - 1);
      start = formatDate(oneYearAgo);
      end = formatDate(today);
      break;

    case "total":
    default:
      return { start: null, end: null }; 
  }

  return { start, end };
}

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

async function loadData(startDate = null, endDate = null) {
  let url = "/api/sales";
  if (startDate && endDate) {
    url += `?startDate=${startDate}&endDate=${endDate}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();

    dashboard.renderTotalSales(data.totalSales ?? 0);
    dashboard.renderTopProducts(data.topProducts ?? []);
    dashboard.renderTopClients(data.topClients ?? []);
  } catch (error) {
    console.error("Error al cargar datos:", error);
  }
}

