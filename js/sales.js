// ========================
// SALES.JS - Gestión de Ventas
// ========================

function loadSalesView() {
    renderSalesTable();
    setupSalesFilters();
}

function renderSalesTable() {
    const sales = getSales();
    const tbody = document.getElementById('salesTbody');

    if (sales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay ventas registradas</td></tr>';
        return;
    }

    let html = '';
    sales.forEach(sale => {
        const saleDate = new Date(sale.date);
        const itemCount = sale.items.length;
        const statusDisplay = {
            'completed': '<span class="badge badge-success">Completada</span>',
            'pending': '<span class="badge badge-warning">Pendiente</span>',
            'cancelled': '<span class="badge badge-danger">Cancelada</span>'
        };

        html += `
            <tr>
                <td><code>${sale.id}</code></td>
                <td>${saleDate.toLocaleString('es-ES')}</td>
                <td>${itemCount} producto${itemCount !== 1 ? 's' : ''}</td>
                <td>${sale.vendedor}</td>
                <td><strong>${formatCurrency(sale.total)}</strong></td>
                <td>${statusDisplay[sale.status] || sale.status}</td>
                <td>
                    <button class="btn-action" onclick="viewSaleDetails('${sale.id}')" title="Ver detalles">
                        <i class="fas fa-receipt"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

function viewSaleDetails(saleId) {
    const sales = getSales();
    const sale = sales.find(s => s.id === saleId);

    if (!sale) return;

    let itemsHTML = '<table class="detail-items"><thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Total</th></tr></thead><tbody>';

    sale.items.forEach(item => {
        itemsHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${formatCurrency(item.price)}</td>
                <td>${item.quantity}</td>
                <td>${formatCurrency(item.total)}</td>
            </tr>
        `;
    });

    itemsHTML += '</tbody></table>';

    const details = `
        <div class="sale-details-modal">
            <div class="detail-row"><strong>ID Venta:</strong> <code>${sale.id}</code></div>
            <div class="detail-row"><strong>Fecha:</strong> ${new Date(sale.date).toLocaleString('es-ES')}</div>
            <div class="detail-row"><strong>Vendedor:</strong> ${sale.vendedor}</div>
            <h4>Productos:</h4>
            ${itemsHTML}
            <div class="sale-totals">
                <div class="total-row"><span>Subtotal:</span> <span>${formatCurrency(sale.subtotal)}</span></div>
                <div class="total-row"><span>Descuento:</span> <span>${formatCurrency(sale.discount)}</span></div>
                <div class="total-row total"><span>Total:</span> <span>${formatCurrency(sale.total)}</span></div>
            </div>
        </div>
    `;

    showConfirmDialog(
        'Detalles de la Venta',
        details,
        () => {}
    );
}

function setupSalesFilters() {
    const salesDate = document.getElementById('salesDate');
    const salesStatus = document.getElementById('salesStatus');

    if (salesDate) {
        salesDate.addEventListener('change', filterSales);
    }

    if (salesStatus) {
        salesStatus.addEventListener('change', filterSales);
    }
}

function filterSales() {
    const selectedDate = document.getElementById('salesDate').value;
    const selectedStatus = document.getElementById('salesStatus').value;
    const sales = getSales();

    let filtered = sales;

    if (selectedDate) {
        const date = new Date(selectedDate);
        date.setHours(0, 0, 0, 0);
        const nextDay = new Date(date);
        nextDay.setDate(nextDay.getDate() + 1);

        filtered = filtered.filter(sale => {
            const saleDate = new Date(sale.date);
            return saleDate >= date && saleDate < nextDay;
        });
    }

    if (selectedStatus) {
        filtered = filtered.filter(sale => sale.status === selectedStatus);
    }

    renderFilteredSales(filtered);
}

function renderFilteredSales(filtered) {
    const tbody = document.getElementById('salesTbody');

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No se encontraron ventas</td></tr>';
        return;
    }

    let html = '';
    filtered.forEach(sale => {
        const saleDate = new Date(sale.date);
        const itemCount = sale.items.length;
        const statusDisplay = {
            'completed': '<span class="badge badge-success">Completada</span>',
            'pending': '<span class="badge badge-warning">Pendiente</span>',
            'cancelled': '<span class="badge badge-danger">Cancelada</span>'
        };

        html += `
            <tr>
                <td><code>${sale.id}</code></td>
                <td>${saleDate.toLocaleString('es-ES')}</td>
                <td>${itemCount} producto${itemCount !== 1 ? 's' : ''}</td>
                <td>${sale.vendedor}</td>
                <td><strong>${formatCurrency(sale.total)}</strong></td>
                <td>${statusDisplay[sale.status] || sale.status}</td>
                <td>
                    <button class="btn-action" onclick="viewSaleDetails('${sale.id}')">
                        <i class="fas fa-receipt"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}
