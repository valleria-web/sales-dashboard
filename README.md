# 📊 Sales Dashboard

**Sales Dashboard** es una aplicación web que transforma datos crudos de clientes, productos y ventas en una visualización clara e interactiva. La aplicación permite monitorear el rendimiento de ventas, identificar patrones de comportamiento y realizar análisis detallados dentro de un rango de tiempo determinado.

## 🚀 Funcionalidades principales

- Visualización de ventas en una tabla dinámica.
- Consulta de los productos vendidos, clientes y totales de cada transacción.
- Backend desarrollado con Node.js y Express.
- Frontend en HTML, CSS y JavaScript.
- Arquitectura modular basada en clases (`Client`, `Product`, `Sale`, etc.).
- Preparado para incorporar filtros, análisis por rango de fechas y visualizaciones gráficas.

## 🧱 Estructura del proyecto

SalesDashboard/
├── public/
│   ├── index.html
│   ├── style.css
│   └── main.js
├── database/
│   └── schemas
│        ├── ClientSchema.js
│        ├── ProductSchema.js
│        └── SaleSchema.js
├── dataAccess/
│   └── SalesRepository.js
├── models/
│   ├── Client.js
│   ├── Sale.js
│   ├── Product.js
│   └── EnumProductType.js
├── controllers/
│   └── SalesController.js
├── reports/
│   ├── TotalSales.js
│   ├── SalesByProduct.js
│   ├── SalesByClient.js
│   └── SalesByRangeAnalitics.js
├── server.js
├── db.js
├── package.json
└── node_modules/


## ⚙️ Tecnologías utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (vanilla)
- **Backend:** Node.js, Express
- **Arquitectura:** Orientada a objetos (OOP) con separación clara de modelos y lógica de presentación

## 📈 Próximas mejoras

- Análisis de ventas por hora, día, semana, mes o año
- Gráficos comparativos (por ejemplo, tipo trading view)
- Filtros por cliente, producto o rango de fechas
- Exportación de datos y reportes

## 🧑‍💻 Instalación y uso

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/sales-dashboard.git
   cd sales-dashboard

Instala las dependencias:

bash
Copiar código
npm install
Inicia el servidor:

bash
Copiar código
node server.js
Abre tu navegador en:

arduino
Copiar código
http://localhost:3000
📄 Licencia
Este proyecto se encuentra bajo la licencia MIT.

