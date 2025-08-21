export class DashboardView {
  constructor() {
    this.salesBox = document.getElementById("total-sales");
    this.productsBox = document.getElementById("top-products");
    this.clientsBox = document.getElementById("top-clients");

    this.productsChart = null;
    this.clientsChart = null;
  }

  renderTotalSales(total) {
    const formatted = this._formatCurrency(total);
    this.salesBox.innerHTML = `
      <div class="dashboard-section">
        <h2>Total Sales</h2>
        <div class="total-amount">${formatted}</div>
      </div>
    `;
  }

  renderTopProducts(products) {
    console.log("Top Products recibidos:", products); 
    this.productsBox.innerHTML = `<div class="dashboard-section">
  <h2>Top 10 Sold Products</h2>
  <canvas id="productsChart" width="100" height="100"></canvas>
</div>`;

    const ctx = document.getElementById("productsChart").getContext("2d");

    const labels = products.map((p) => p.name);
    const data = products.map((p) => p.quantity);

    if (this.productsChart) this.productsChart.destroy();

    this.productsChart = new Chart(ctx, {
      type: "doughnut", 
      data: {
        labels,
        datasets: [
          {
            label: "Cantidad vendida",
            data,
            backgroundColor: this._generateColors(products.length),
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
          },
        },
      },
    });
  }

  renderTopClients(clients) {
    this.clientsBox.innerHTML = `<div class="dashboard-section">
      <h2>Top 10 Clients</h2>
      <canvas id="clientsChart" height="100"></canvas>
    </div>`;

    const ctx = document.getElementById("clientsChart").getContext("2d");

    const labels = clients.map((c) => c.name);
    const data = clients.map((c) => c.purchases);

    if (this.clientsChart) this.clientsChart.destroy();

    this.clientsChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Compras",
            data,
            backgroundColor: "#28a745",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
      },
    });
  }

  _formatCurrency(value) {
    return `$${Number(value).toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  _generateColors(count) {
    const baseColors = [
      "#007bff",
      "#28a745",
      "#ffc107",
      "#dc3545",
      "#6610f2",
      "#fd7e14",
      "#20c997",
      "#17a2b8",
      "#6f42c1",
      "#e83e8c",
    ];
    return baseColors.slice(0, count);
  }
}
