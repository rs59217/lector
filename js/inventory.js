// ========================
// INVENTORY.JS - Gestión de Inventario
// ========================

function loadInventoryView() {
    updateInventoryStats();
    renderInventoryTable();
    setupInventoryFilters();
}

function updateInventoryStats() {
    const products = getProducts();
    const lowStockProducts = getLowStockProducts();
    const totalValue = calculateTotalInventoryValue();

    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('lowStockCount').textContent = lowStockProducts.length;
    document.getElementById('totalValue').textContent = formatCurrency(totalValue);
}

function renderInventoryTable() {
    const products = getProducts();
    const tbody = document.getElementById('inventoryTbody');

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay productos en el inventario</td></tr>';
        return;
    }

    let html = '';
    products.forEach(product => {
        const value = (product.price * product.stock).toFixed(2);
        const stockClass = product.stock === 0 ? 'out-of-stock' : product.stock < 10 ? 'low-stock' : '';

        html += `
            <tr>
                <td><code>${product.barcode}</code></td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>${formatCurrency(product.price)}</td>
                <td><span class="stock-badge ${stockClass}">${product.stock}</span></td>
                <td>${formatCurrency(value)}</td>
                <td>
                    <button class="btn-action" onclick="viewProductDetails(${product.id})" title="Ver detalles">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action" onclick="editProduct(${product.id})" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

function setupInventoryFilters() {
    const searchInput = document.getElementById('inventorySearch');
    const categoryFilter = document.getElementById('categoryFilter');

    if (searchInput) {
        searchInput.addEventListener('input', filterInventory);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterInventory);
    }
}

function filterInventory() {
    const searchTerm = document.getElementById('inventorySearch').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const products = getProducts();

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.barcode.includes(searchTerm) ||
                            product.sku.includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        return matchesSearch && matchesCategory;
    });

    renderFilteredInventory(filtered);
}

function renderFilteredInventory(filtered) {
    const tbody = document.getElementById('inventoryTbody');

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No se encontraron productos</td></tr>';
        return;
    }

    let html = '';
    filtered.forEach(product => {
        const value = (product.price * product.stock).toFixed(2);
        const stockClass = product.stock === 0 ? 'out-of-stock' : product.stock < 10 ? 'low-stock' : '';

        html += `
            <tr>
                <td><code>${product.barcode}</code></td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>${formatCurrency(product.price)}</td>
                <td><span class="stock-badge ${stockClass}">${product.stock}</span></td>
                <td>${formatCurrency(value)}</td>
                <td>
                    <button class="btn-action" onclick="viewProductDetails(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

function viewProductDetails(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const details = `
        <div class="product-details-modal">
            <h3>${product.name}</h3>
            <table class="detail-table">
                <tr><td><strong>Código de Barra:</strong></td><td><code>${product.barcode}</code></td></tr>
                <tr><td><strong>SKU:</strong></td><td><code>${product.sku}</code></td></tr>
                <tr><td><strong>Categoría:</strong></td><td>${product.category}</td></tr>
                <tr><td><strong>Precio:</strong></td><td>${formatCurrency(product.price)}</td></tr>
                <tr><td><strong>Stock Actual:</strong></td><td><strong>${product.stock}</strong></td></tr>
                <tr><td><strong>Valor Total:</strong></td><td>${formatCurrency(product.price * product.stock)}</td></tr>
                <tr><td><strong>Descripción:</strong></td><td>${product.description}</td></tr>
                <tr><td><strong>Creado:</strong></td><td>${new Date(product.createdAt).toLocaleString()}</td></tr>
            </table>
        </div>
    `;

    showConfirmDialog(
        'Detalles del Producto',
        details,
        () => {}
    );
}

function editProduct(productId) {
    const product = getProductById(productId);
    if (!product) return;

    showNotification('Función de edición en desarrollo', 'info');
}

// Listeners para configuración
document.addEventListener('DOMContentLoaded', () => {
    const importBtn = document.getElementById('importBtn');
    if (importBtn) {
        importBtn.addEventListener('click', () => {
            showConfirmDialog(
                'Importar de HOLA',
                '¿Importar todos los productos del proyecto HOLA? Esto reemplazará el inventario actual.',
                () => {
                    importProductsFromHOLA();
                    updateInventoryStats();
                    renderInventoryTable();
                    showNotification('Productos importados exitosamente', 'success');
                }
            );
        });
    }

    const backupBtn = document.getElementById('backupBtn');
    if (backupBtn) {
        backupBtn.addEventListener('click', () => {
            const backup = {
                timestamp: new Date().toISOString(),
                products: getProducts(),
                sales: getSales()
            };
            downloadFile(JSON.stringify(backup, null, 2), `backup-${Date.now()}.json`, 'application/json');
            showNotification('Backup creado exitosamente', 'success');
        });
    }

    const clearDataBtn = document.getElementById('clearDataBtn');
    if (clearDataBtn) {
        clearDataBtn.addEventListener('click', () => {
            showConfirmDialog(
                'Limpiar Datos',
                'Advertencia: Esta acción eliminará todos los datos. ¿Continuar?',
                () => {
                    localStorage.removeItem(PRODUCTS_KEY);
                    localStorage.removeItem(SALES_KEY);
                    localStorage.removeItem(SCANS_KEY);
                    location.reload();
                }
            );
        });
    }
});
