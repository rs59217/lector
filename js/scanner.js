// ========================
// SCANNER.JS - Lógica de Escaneo
// ========================

let currentCart = [];
let currentProduct = null;

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const barcodeInput = document.getElementById('barcodeInput');
    const searchBtn = document.getElementById('searchBtn');
    const addToCartBtn = document.getElementById('addToCartBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    barcodeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            scanBarcode();
        }
    });

    searchBtn.addEventListener('click', scanBarcode);
    addToCartBtn.addEventListener('click', addToCart);
    clearCartBtn.addEventListener('click', clearCart);
    checkoutBtn.addEventListener('click', completeSale);

    // Navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchSection(link.dataset.section);
        });
    });

    // Inicializar UI
    loadInventoryView();
    loadSalesView();
    loadReportsView();
});

// ========================
// FUNCIONES DE ESCANEO
// ========================

function scanBarcode() {
    const barcodeInput = document.getElementById('barcodeInput');
    const barcode = barcodeInput.value.trim();

    if (!barcode) {
        showNotification('Por favor ingresa un código de barras', 'warning');
        return;
    }

    recordScan(barcode);
    const product = getProductByBarcode(barcode);

    if (!product) {
        showNotification('Producto no encontrado', 'error');
        barcodeInput.value = '';
        return;
    }

    // Mostrar resultado
    displayScanResult(product);
    barcodeInput.value = '';

    // Reproducir sonido
    const soundNotif = document.getElementById('soundNotification');
    if (soundNotif && soundNotif.checked) {
        playSound();
    }
}

function displayScanResult(product) {
    currentProduct = product;

    const scanResult = document.getElementById('scanResult');
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productCode').textContent = product.barcode;
    document.getElementById('productSKU').textContent = product.sku;
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productPrice').textContent = formatCurrency(product.price);
    document.getElementById('productDesc').textContent = product.description;

    // Actualizar stock visual
    const stockBadge = document.getElementById('productStock');
    stockBadge.textContent = product.stock + ' unidades';
    stockBadge.classList.remove('low-stock', 'out-of-stock');

    if (product.stock === 0) {
        stockBadge.classList.add('out-of-stock');
    } else if (product.stock < 10) {
        stockBadge.classList.add('low-stock');
    }

    // Resetear cantidad
    document.getElementById('quantityInput').value = 1;

    // Mostrar panel
    scanResult.classList.remove('hidden');

    // Auto-focus en cantidad
    document.getElementById('quantityInput').focus();
}

function closeScanResult() {
    document.getElementById('scanResult').classList.add('hidden');
    currentProduct = null;
    document.getElementById('barcodeInput').focus();
}

function increaseQty() {
    const input = document.getElementById('quantityInput');
    const max = currentProduct ? currentProduct.stock : 999;
    if (parseInt(input.value) < max) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQty() {
    const input = document.getElementById('quantityInput');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// ========================
// FUNCIONES DEL CARRITO
// ========================

function addToCart() {
    if (!currentProduct) return;

    const quantity = parseInt(document.getElementById('quantityInput').value);

    if (quantity > currentProduct.stock) {
        showNotification('Stock insuficiente', 'error');
        return;
    }

    // Verificar si ya está en carrito
    const existingItem = currentCart.find(item => item.productId === currentProduct.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        currentCart.push({
            productId: currentProduct.id,
            quantity: quantity,
            product: currentProduct
        });
    }

    updateCartDisplay();
    showNotification(`${currentProduct.name} agregado al carrito`, 'success');
    closeScanResult();
}

function removeFromCart(productId) {
    currentCart = currentCart.filter(item => item.productId !== productId);
    updateCartDisplay();
    showNotification('Producto removido del carrito', 'info');
}

function updateCartQuantity(productId, quantity) {
    const item = currentCart.find(item => item.productId === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const subtotal = document.getElementById('subtotal');
    const discount = document.getElementById('discount');
    const cartTotal = document.getElementById('cartTotal');

    if (currentCart.length === 0) {
        cartItems.innerHTML = '<p class="empty-message">El carrito está vacío</p>';
        subtotal.textContent = '$0.00';
        discount.textContent = '$0.00';
        cartTotal.textContent = '$0.00';
        return;
    }

    let html = '';
    let subtotalAmount = 0;

    currentCart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        subtotalAmount += itemTotal;

        html += `
            <div class="cart-item">
                <div class="item-header">
                    <strong>${item.product.name}</strong>
                    <button class="btn-remove" onclick="removeFromCart(${item.productId})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="item-details">
                    <span>${formatCurrency(item.product.price)} × </span>
                    <input type="number" value="${item.quantity}" min="1" 
                           onchange="updateCartQuantity(${item.productId}, this.value)"
                           class="qty-small">
                    <span class="item-total">${formatCurrency(itemTotal)}</span>
                </div>
            </div>
        `;
    });

    cartItems.innerHTML = html;
    const discountAmount = 0;
    const totalAmount = subtotalAmount - discountAmount;

    subtotal.textContent = formatCurrency(subtotalAmount);
    discount.textContent = formatCurrency(discountAmount);
    cartTotal.textContent = formatCurrency(totalAmount);
}

function clearCart() {
    if (currentCart.length === 0) return;

    showConfirmDialog('¿Limpiar carrito?', '¿Estás seguro de que deseas limpiar el carrito?', () => {
        currentCart = [];
        updateCartDisplay();
        showNotification('Carrito limpiado', 'info');
    });
}

function completeSale() {
    if (currentCart.length === 0) {
        showNotification('El carrito está vacío', 'warning');
        return;
    }

    const vendedor = document.getElementById('userName').value || 'Usuario';
    const sale = createSale(currentCart, vendedor);

    showNotification(`Venta completada: ${sale.id}`, 'success');
    currentCart = [];
    updateCartDisplay();
    loadSalesView();
    loadReportsView();
}

// ========================
// INTERFAZ Y NAVEGACIÓN
// ========================

function switchSection(sectionName) {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Actualizar nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Mostrar sección seleccionada
    const section = document.getElementById(sectionName + '-section');
    if (section) {
        section.classList.add('active');
    }

    // Marcar nav link como activo
    const navLink = document.querySelector(`[data-section="${sectionName}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }

    // Recargar datos según sección
    if (sectionName === 'inventory') {
        loadInventoryView();
    } else if (sectionName === 'sales') {
        loadSalesView();
    } else if (sectionName === 'reports') {
        loadReportsView();
    } else if (sectionName === 'scanner') {
        document.getElementById('barcodeInput').focus();
    }
}

// ========================
// NOTIFICACIONES
// ========================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation' : type === 'warning' ? 'warning' : 'info'}-circle"></i>
            ${message}
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function showConfirmDialog(title, message, callback) {
    const modal = document.getElementById('confirmModal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').textContent = message;

    const confirmBtn = document.getElementById('confirmBtn');
    confirmBtn.onclick = () => {
        callback();
        closeModal();
    };

    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('confirmModal');
    modal.classList.remove('show');
}

// ========================
// EXPORTACIÓN DE DATOS
// ========================

document.addEventListener('DOMContentLoaded', () => {
    // Botones de exportación
    const exportCSVBtn = document.getElementById('exportCSV');
    if (exportCSVBtn) {
        exportCSVBtn.addEventListener('click', () => {
            const csv = exportToCSV();
            downloadFile(csv, 'barcode-report.csv', 'text/csv');
        });
    }

    const exportJSONBtn = document.getElementById('exportJSON');
    if (exportJSONBtn) {
        exportJSONBtn.addEventListener('click', () => {
            const json = exportToJSON();
            downloadFile(JSON.stringify(json, null, 2), 'barcode-data.json', 'application/json');
        });
    }

    const printReportBtn = document.getElementById('printReport');
    if (printReportBtn) {
        printReportBtn.addEventListener('click', printReport);
    }
});

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    showNotification(`Archivo descargado: ${filename}`, 'success');
}

function printReport() {
    window.print();
}
