// ========================
// MAIN.JS - Lógica de Interfaz
// ========================

let currentCart = [];
let currentProduct = null;

// ========================
// INICIALIZACIÓN
// ========================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Aplicación cargada');
    initializeEventListeners();
    updateCartDisplay();
});

function initializeEventListeners() {
    const barcodeInput = document.getElementById('barcodeInput');
    const searchBtn = document.getElementById('searchBtn');
    const closeProductBtn = document.getElementById('closeProductBtn');
    const qtyMinusBtn = document.getElementById('qtyMinusBtn');
    const qtyPlusBtn = document.getElementById('qtyPlusBtn');
    const qtyInput = document.getElementById('qtyInput');
    const addToCartBtn = document.getElementById('addToCartBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const completeBtn = document.getElementById('completeBtn');
    const syncBtn = document.getElementById('syncBtn');

    // Escaneo
    barcodeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            scanBarcode();
        }
    });

    searchBtn.addEventListener('click', scanBarcode);
    closeProductBtn.addEventListener('click', closeProductView);

    // Cantidad
    qtyMinusBtn.addEventListener('click', decreaseQty);
    qtyPlusBtn.addEventListener('click', increaseQty);
    qtyInput.addEventListener('input', updateTotalPrice);
    qtyInput.addEventListener('change', updateTotalPrice);

    // Carrito
    addToCartBtn.addEventListener('click', addToCart);
    clearCartBtn.addEventListener('click', clearCart);
    completeBtn.addEventListener('click', completeSale);

    // Sincronización
    syncBtn.addEventListener('click', syncWithHOLA);

    // Modal
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalCancelBtn').addEventListener('click', closeModal);
}

// ========================
// ESCANEO
// ========================

function scanBarcode() {
    const barcodeInput = document.getElementById('barcodeInput');
    const barcode = barcodeInput.value.trim().toUpperCase();

    if (!barcode) {
        showToast('Ingresa un código de barras', 'warning');
        return;
    }

    const product = getProductByBarcode(barcode);

    if (!product) {
        showToast('❌ Producto no encontrado', 'error');
        barcodeInput.value = '';
        barcodeInput.focus();
        return;
    }

    showProductView(product);
    barcodeInput.value = '';
    barcodeInput.focus();
}

function showProductView(product) {
    currentProduct = product;

    // Actualizar información
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productCode').textContent = product.barcode;
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productPrice').textContent = formatCurrencyUSD(product.price);
    document.getElementById('productDesc').textContent = product.description;
    
    // Stock
    const stockElement = document.getElementById('productStock');
    stockElement.textContent = product.stock + ' unidades';
    stockElement.classList.remove('low-stock', 'out-of-stock');
    
    if (product.stock === 0) {
        stockElement.classList.add('out-of-stock');
    } else if (product.stock < 5) {
        stockElement.classList.add('low-stock');
    }

    // Reset cantidad
    document.getElementById('qtyInput').value = 1;
    updateTotalPrice();

    // Mostrar panel
    document.getElementById('productSection').classList.remove('hidden');
    document.getElementById('qtyInput').focus();
}

function closeProductView() {
    document.getElementById('productSection').classList.add('hidden');
    currentProduct = null;
    document.getElementById('barcodeInput').focus();
}

// ========================
// CANTIDAD
// ========================

function increaseQty() {
    const input = document.getElementById('qtyInput');
    const max = currentProduct ? currentProduct.stock : 999;
    const current = parseInt(input.value) || 0;
    
    if (current < max) {
        input.value = current + 1;
        updateTotalPrice();
    }
}

function decreaseQty() {
    const input = document.getElementById('qtyInput');
    const current = parseInt(input.value) || 0;
    
    if (current > 1) {
        input.value = current - 1;
        updateTotalPrice();
    }
}

function updateTotalPrice() {
    if (!currentProduct) return;
    
    const qty = parseInt(document.getElementById('qtyInput').value) || 1;
    const total = currentProduct.price * qty;
    document.getElementById('totalPrice').textContent = formatCurrencyUSD(total);
}

// ========================
// CARRITO
// ========================

function addToCart() {
    if (!currentProduct) return;

    const qty = parseInt(document.getElementById('qtyInput').value) || 1;

    if (qty > currentProduct.stock) {
        showToast('❌ Stock insuficiente', 'error');
        return;
    }

    // Verificar si ya existe en carrito
    const existingItem = currentCart.find(item => item.id === currentProduct.id);

    if (existingItem) {
        const newQty = existingItem.quantity + qty;
        if (newQty > currentProduct.stock) {
            showToast('❌ No hay suficiente stock para esa cantidad', 'error');
            return;
        }
        existingItem.quantity = newQty;
    } else {
        currentCart.push({
            id: currentProduct.id,
            barcode: currentProduct.barcode,
            productId: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            quantity: qty
        });
    }

    showToast(`✅ ${currentProduct.name} agregado`, 'success');
    updateCartDisplay();
    closeProductView();
}

function updateCartDisplay() {
    const cartEmpty = document.getElementById('cartEmpty');
    const cartContainer = document.getElementById('cartContainer');
    const cartItems = document.getElementById('cartItems');

    if (currentCart.length === 0) {
        cartEmpty.classList.remove('hidden');
        cartContainer.classList.add('hidden');
        return;
    }

    cartEmpty.classList.add('hidden');
    cartContainer.classList.remove('hidden');

    let html = '';
    let total = 0;

    currentCart.forEach((item, idx) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        html += `
            <div class="cart-item">
                <div class="item-info">
                    <div class="item-name">${item.name}</div>
                    <div class="item-meta">
                        ${formatCurrencyUSD(item.price)} × ${item.quantity} unid.
                    </div>
                </div>
                <div class="item-total">
                    ${formatCurrencyUSD(itemTotal)}
                </div>
                <button class="btn-remove" onclick="removeFromCart(${idx})" title="Eliminar">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });

    cartItems.innerHTML = html;
    document.getElementById('subtotalValue').textContent = formatCurrencyUSD(total);
    document.getElementById('cartTotalValue').textContent = formatCurrencyUSD(total);
}

function removeFromCart(idx) {
    currentCart.splice(idx, 1);
    updateCartDisplay();
    showToast('Producto removido del carrito', 'info');
}

function clearCart() {
    if (currentCart.length === 0) return;

    showModal(
        'Limpiar Carrito',
        '¿Está seguro de que desea limpiar el carrito?',
        () => {
            currentCart = [];
            updateCartDisplay();
            showToast('Carrito limpiado', 'info');
        }
    );
}

function completeSale() {
    if (currentCart.length === 0) {
        showToast('⚠️ El carrito está vacío', 'warning');
        return;
    }

    const total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    showModal(
        'Confirmar Venta',
        `Total a pagar: <strong>${formatCurrencyUSD(total)}</strong><br>` +
        `Productos: ${currentCart.length} item${currentCart.length !== 1 ? 's' : ''}`,
        () => {
            processSale();
        }
    );
}

function processSale() {
    try {
        // Crear la venta
        const sale = createSale(currentCart);

        // Mostrar confirmación
        showToast(`✅ VENTA COMPLETADA: ${sale.id}`, 'success');

        // Limpiar carrito
        currentCart = [];
        updateCartDisplay();

        // Actualizar datos visuales
        document.getElementById('barcodeInput').focus();

    } catch (error) {
        showToast('❌ Error al completar la venta: ' + error.message, 'error');
        console.error('Error:', error);
    }
}

// ========================
// SINCRONIZACIÓN
// ========================

function syncWithHOLA() {
    const syncBtn = document.getElementById('syncBtn');
    const statusMsg = document.getElementById('statusMsg');

    syncBtn.disabled = true;
    syncBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sincronizando...';
    statusMsg.textContent = 'Sincronizando...';

    setTimeout(() => {
        try {
            syncFromHOLA();
            showToast('✅ Sincronizado con HOLA', 'success');
            statusMsg.textContent = '✅ Última sincronización: ' + new Date().toLocaleTimeString();
        } catch (error) {
            showToast('❌ Error en sincronización', 'error');
            statusMsg.textContent = '❌ Error de sincronización';
            console.error(error);
        }

        syncBtn.disabled = false;
        syncBtn.innerHTML = '<i class="fas fa-sync"></i> Sincronizar';
    }, 1500);
}

// ========================
// NOTIFICACIONES
// ========================

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.className = `toast ${type}`;
    toast.innerHTML = message;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function showModal(title, message, onConfirm) {
    const modal = document.getElementById('modal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = message;

    const confirmBtn = document.getElementById('modalConfirmBtn');
    confirmBtn.onclick = () => {
        onConfirm();
        closeModal();
    };

    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
}

// ========================
// INICIALIZACIÓN
// ========================

console.log('✅ Script main.js cargado correctamente');
