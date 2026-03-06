// ========================
// CAMERA.JS - Escaneo con Cámara - MINIMALISTA
// ========================

let codeReader = null;
let currentProduct = null;

// ========================
// INICIALIZACIÓN
// ========================

document.addEventListener('DOMContentLoaded',() => {
    console.log('✅ App cargada');
    initializeCamera();
    setupEventListeners();
});

function initializeCamera() {
    // Inicializar ZXing
    const codeReader = new ZXing.BrowserMultiFormatReader();
    
    // Solicitar permiso y empezar escaneo
    codeReader.decodeFromVideoDevice(undefined, 'video', (result, err) => {
        if (result) {
            const barcode = result.getText();
            console.log('✅ Código escaneado:', barcode);
            scanCode(barcode);
        }
        if (err && err.name !== 'NotFoundError') {
            console.log('Error:', err);
        }
    }).catch(err => {
        console.error('Error de cámara:', err);
        showToast('No se puede acceder a la cámara', 'error');
    });
}

function setupEventListeners() {
    // Botones principales
    document.getElementById('sellBtn').addEventListener('click', processSale);
    document.getElementById('backBtn').addEventListener('click', goBackToScanner);
    document.getElementById('syncBtn').addEventListener('click', syncWithHOLA);

    // Input manual
    const manualInput = document.getElementById('manualInput');
    manualInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const code = manualInput.value.trim().toUpperCase();
            if (code) {
                scanCode(code);
                manualInput.value = '';
            }
        }
    });
}

// ========================
// ESCANEO
// ========================

function scanCode(barcode) {
    const product = getProductByBarcode(barcode);

    if (!product) {
        showToast('❌ Producto no encontrado', 'error');
        return;
    }

    if (product.stock <= 0) {
        showToast('⚠️ Sin stock disponible', 'warning');
        return;
    }

    showProductView(product);
    showToast(`✅ ${product.name} escaneado`, 'success');
}

function showProductView(product) {
    currentProduct = product;

    // Mostrar datos del producto
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productCode').textContent = product.barcode;
    document.getElementById('productPrice').textContent = formatCurrencyUSD(product.price);

    // Stock status
    const stockElement = document.getElementById('productStock');
    stockElement.textContent = product.stock + ' unidades';

    // Mostrar panel
    document.getElementById('scannerSection').classList.add('hidden');
    document.getElementById('productSection').classList.remove('hidden');
}

function goBackToScanner() {
    currentProduct = null;
    document.getElementById('productSection').classList.add('hidden');
    document.getElementById('scannerSection').classList.remove('hidden');
    document.getElementById('manualInput').focus();
}

// ========================
// VENTA - SIN CANTIDAD
// ========================

function processSale() {
    if (!currentProduct) return;

    // Vender solo 1 unidad
    const qty = 1;
    const total = currentProduct.price * qty;

    // Confirmar venta rápida
    const confirmed = confirm(
        `¿Vender 1x ${currentProduct.name}?\n` +
        `Precio: ${formatCurrencyUSD(total)}`
    );

    if (!confirmed) return;

    try {
        // Crear la venta
        const sale = createSale([{
            productId: currentProduct.id,
            barcode: currentProduct.barcode,
            quantity: qty
        }]);

        showToast(`✅ VENTA OK!`, 'success');

        // Volver a scanner
        setTimeout(() => {
            goBackToScanner();
            document.getElementById('manualInput').focus();
        }, 1500);

    } catch (error) {
        showToast('❌ Error al guardar venta', 'error');
        console.error(error);
    }
}

// ========================
// SINCRONIZACIÓN
// ========================

function syncWithHOLA() {
    const syncBtn = document.getElementById('syncBtn');
    syncBtn.disabled = true;
    syncBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

    setTimeout(() => {
        try {
            syncFromHOLA();
            showToast('✅ Sincronizado', 'success');
        } catch (error) {
            showToast('❌ Error de sincronización', 'error');
        }

        syncBtn.disabled = false;
        syncBtn.innerHTML = '<i class="fas fa-sync"></i>';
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

console.log('✅ camera.js cargado');
