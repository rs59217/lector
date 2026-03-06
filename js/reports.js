// ========================
// REPORTS.JS - Reportes y Análisis
// ========================

function loadReportsView() {
    updateReportsData();
}

function updateReportsData() {
    // Ventas del día
    const todaysSales = getTodaysSales();
    const todayAmount = todaysSales.reduce((sum, s) => sum + s.total, 0);
    document.getElementById('todaySales').textContent = formatCurrency(todayAmount);
    document.getElementById('todayTransactions').textContent = todaysSales.length;

    // Productos más vendidos
    const topProducts = getTopSellingProducts(5);
    if (topProducts.length > 0) {
        const topProduct = topProducts[0];
        document.getElementById('topProduct').textContent = topProduct.product.name;
        document.getElementById('topProductQty').textContent = topProduct.quantity;
    }

    // Vendedor top (simulado)
    const sales = getSales();
    const vendedorMap = {};
    sales.forEach(sale => {
        vendedorMap[sale.vendedor] = (vendedorMap[sale.vendedor] || 0) + sale.total;
    });

    if (Object.keys(vendedorMap).length > 0) {
        const topVendedor = Object.entries(vendedorMap).sort((a, b) => b[1] - a[1])[0];
        document.getElementById('topSeller').textContent = topVendedor[0];
        document.getElementById('topSellerAmount').textContent = formatCurrency(topVendedor[1]);
    }

    // Promedio por venta
    const totalSalesAmount = getTotalSalesAmount();
    const avgSale = sales.length > 0 ? totalSalesAmount / sales.length : 0;
    document.getElementById('avgSale').textContent = formatCurrency(avgSale);
    document.getElementById('totalSalesAmount').textContent = formatCurrency(totalSalesAmount);
}

function printReport() {
    const printWindow = window.open('', '', 'height=800,width=900');
    const sales = getSales();
    const products = getProducts();

    let htmlContent = `
        <html>
            <head>
                <title>Reporte de Barcode Reader</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    h1 { text-align: center; color: #333; }
                    h2 { color: #666; margin-top: 20px; border-bottom: 2px solid #007bff; padding-bottom: 5px; }
                    table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #007bff; color: white; }
                    .summary { margin: 20px 0; padding: 10px; background-color: #f0f0f0; border-radius: 5px; }
                    .summary-row { display: flex; justify-content: space-between; margin: 5px 0; }
                    .page-break { page-break-after: always; }
                    .footer { text-align: center; margin-top: 30px; color: #999; font-size: 12px; }
                </style>
            </head>
            <body>
                <h1>Reporte de Barcode Reader Pro</h1>
                <p><strong>Generado:</strong> ${new Date().toLocaleString('es-ES')}</p>

                <h2>Resumen General</h2>
                <div class="summary">
                    <div class="summary-row">
                        <span>Total de Productos en Inventario:</span>
                        <strong>${products.length}</strong>
                    </div>
                    <div class="summary-row">
                        <span>Total de Ventas:</span>
                        <strong>${sales.length}</strong>
                    </div>
                    <div class="summary-row">
                        <span>Monto Total de Ventas:</span>
                        <strong>${formatCurrency(getTotalSalesAmount())}</strong>
                    </div>
                    <div class="summary-row">
                        <span>Valor Total del Inventario:</span>
                        <strong>${formatCurrency(calculateTotalInventoryValue())}</strong>
                    </div>
                </div>

                <h2>Inventario Actual</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Valor Total</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    products.forEach(p => {
        const value = (p.price * p.stock).toFixed(2);
        htmlContent += `
            <tr>
                <td>${p.barcode}</td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>${formatCurrency(p.price)}</td>
                <td>${p.stock}</td>
                <td>${formatCurrency(value)}</td>
            </tr>
        `;
    });

    htmlContent += `
                    </tbody>
                </table>

                <div class="page-break"></div>

                <h2>Historial de Ventas</h2>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Fecha</th>
                            <th>Vendedor</th>
                            <th>Productos</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    sales.forEach(s => {
        htmlContent += `
            <tr>
                <td>${s.id}</td>
                <td>${new Date(s.date).toLocaleString('es-ES')}</td>
                <td>${s.vendedor}</td>
                <td>${s.items.length}</td>
                <td>${formatCurrency(s.total)}</td>
            </tr>
        `;
    });

    htmlContent += `
                    </tbody>
                </table>

                <div class="footer">
                    <p>Este reporte fue generado automáticamente por Barcode Reader Pro</p>
                    <p>© 2026 Barcode Reader Pro</p>
                </div>
            </body>
        </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
}
