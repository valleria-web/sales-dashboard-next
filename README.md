
# 📊 Sales Dashboard (Next.js)

**Sales Dashboard** is a web application that transforms raw client, product, and sales data into interactive charts, tables, and reports. Built with **Next.js**, it allows monitoring sales performance, identifying trends, and filtering by date ranges.

---

## 🚀 Features

- Dynamic sales table with transaction details.
- Interactive charts for top products and top clients.
- Filter sales by date ranges.
- Backend logic implemented with modular classes (`Client`, `Product`, `Sale`, etc.).
- Fully functional with in-memory mock database (ready for MongoDB integration).
- Ready for deployment on **Vercel**.

---

## 🧱 Project Structure

```
sales-dashboard-next/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── dashboard/
│   │   ├── page.js
│   │   └── DashboardView.jsx
│   ├── api/
│   │   └── sales/
│   │       └── route.js
│   └── globals.css
│
├── components/
│   ├── ChartView.jsx
│   ├── SalesTable.jsx
│   └── ReportsPanel.jsx
│
├── lib/
│   ├── db.js
│   ├── dataAccess/
│   │   └── SalesRepository.js
│   ├── models/
│   │   ├── Client.js
│   │   ├── Product.js
│   │   ├── Sale.js
│   │   └── EnumProductType.js
│   ├── database/
│   │   └── schemas/
│   │       ├── ClientSchema.js
│   │       ├── ProductSchema.js
│   │       └── SaleSchema.js
│   ├── controllers/
│   │   └── SalesController.js
│   └── reports/
│       ├── TotalSales.js
│       ├── SalesByProduct.js
│       ├── SalesByClient.js
│       └── SalesByRangeAnalitics.js
├── package.json
├── next.config.js
└── node_modules/
```

---

## ⚙️ Technologies

- **Frontend:** Next.js (React), HTML5, CSS3, TailwindCSS  
- **Backend:** Node.js, Express  
- **Architecture:** Object-Oriented Programming (OOP) with separation of models, controllers, and presentation logic  

---

## 📈 Upcoming Improvements

- Sales analysis by hour, day, week, month, or year.  
- Comparative charts and dashboards (e.g., trading view style).  
- Advanced filters (by client, product, or date range).  
- Export reports to CSV/PDF.  
- MongoDB or other persistent storage integration.

---

## 🧑‍💻 Installation & Development

1. Clone the repository:

```bash
git clone https://github.com/your-username/sales-dashboard.git
cd sales-dashboard-next
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser at:

```
http://localhost:3000
```

---

## 🌐 Deployment on Vercel

1. Install Vercel CLI (optional):

```bash
npm i -g vercel
```

2. Deploy your project:

```bash
vercel
```

3. Follow the prompts to link your GitHub repo or create a new project.

4. (Optional) Set environment variables in **Vercel Dashboard → Settings → Environment Variables**:

```
NEXT_PUBLIC_BASE_URL=https://<your-vercel-project>.vercel.app
```

5. Access your live dashboard at the URL provided by Vercel.

---

## 📄 License

This project is licensed under the MIT License.