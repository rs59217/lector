// ========================
// API.JS - Sincronización con HOLA
// ========================

const SALES_KEY = 'barcode_sales';
const INVENTORY_KEY = 'barcode_inventory';

// Productos por defecto de HOLA
const DEFAULT_PRODUCTS = [
    {
        id: 1,
        sku: '000001',
        name: 'Laptop Dell XPS 13',
        category: 'Electrónica',
        price: 1299.99,
        stock: 15,
        description: 'Laptop ultralight con procesador Intel i7',
        barcode: '000001'
    },
    {
        id: 2,
        sku: '000002',
        name: 'iPhone 15 Pro',
        category: 'Electrónica',
        price: 999.99,
        stock: 25,
        description: 'Smartphone premium con cámara avanzada',
        barcode: '000002'
    },
    {
        id: 3,
        sku: '000003',
        name: 'Camiseta Cotton Premium',
        category: 'Ropa',
        price: 29.99,
        stock: 100,
        description: 'Camiseta de algodón de alta calidad',
        barcode: '000003'
    },
    {
        id: 4,
        sku: '000004',
        name: 'Samsung 55" 4K TV',
        category: 'Electrónica',
        price: 599.99,
        stock: 8,
        description: 'Televisor 4K con Smart TV integrado',
        barcode: '000004'
    },
    {
        id: 5,
        sku: '000005',
        name: 'Sony Headphones',
        category: 'Electrónica',
        price: 249.99,
        stock: 30,
        description: 'Audífonos inalámbricos con cancelación de ruido',
        barcode: '000005'
    }
];

// ========================
// FUNCIONES DE INVENTARIO
// ========================

function getInventory() {
    const stored = localStorage.getItem(INVENTORY_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Primera carga: copiar de HOLA
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
}

function saveInventory(products) {
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(products));
    syncToHOLA(products);
}

function getProductByBarcode(barcode) {
    const inventory = getInventory();
    return inventory.find(p => 
        p.barcode === barcode || 
        p.sku === barcode ||
        p.barcode.toUpperCase() === barcode.toUpperCase() ||
        p.sku.toUpperCase() === barcode.toUpperCase()
    );
}

function updateStock(productId, quantity) {
    const inventory = getInventory();
    const product = inventory.find(p => p.id === productId);
    
    if (product) {
        if (product.stock >= quantity) {
            product.stock -= quantity;
            saveInventory(inventory);
            return true;
        }
        return false; // Stock insuficiente
    }
    return false;
}

// ========================
// FUNCIONES DE VENTAS
// ========================

function getSales() {
    const stored = localStorage.getItem(SALES_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveSales(sales) {
    localStorage.setItem(SALES_KEY, JSON.stringify(sales));
}

function createSale(items) {
    const sales = getSales();
    
    let subtotal = 0;
    const saleItems = [];

    items.forEach(item => {
        const product = getProductByBarcode(item.barcode);
        if (product) {
            const total = product.price * item.quantity;
            subtotal += total;
            
            saleItems.push({
                productId: product.id,
                barcode: product.barcode,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                total: total
            });

            // Actualizar stock
            updateStock(product.id, item.quantity);
        }
    });

    const sale = {
        id: 'VENTA-' + Date.now().toString(36).toUpperCase(),
        date: new Date().toISOString(),
        items: saleItems,
        total: subtotal,
        status: 'completed'
    };

    sales.push(sale);
    saveSales(sales);
    
    return sale;
}

// ========================
// SINCRONIZACIÓN CON HOLA
// ========================

function syncToHOLA(inventory) {
    // Guardar en localStorage con clave compartida
    const syncData = {
        timestamp: new Date().toISOString(),
        inventory: inventory,
        source: 'barcode-reader'
    };

    try {
        localStorage.setItem('HOLA_SYNC_DATA', JSON.stringify(syncData));
        console.log('✅ Sincronizado a HOLA');
    } catch (error) {
        console.error('Error al sincronizar con HOLA:', error);
    }
}

function syncFromHOLA() {
    // Intenta cargar los datos más recientes de HOLA
    try {
        const holaData = localStorage.getItem('HOLA_INVENTORY');
        if (holaData) {
            const products = JSON.parse(holaData);
            localStorage.setItem(INVENTORY_KEY, JSON.stringify(products));
            console.log('✅ Inventario actualizado desde HOLA');
            return products;
        }
    } catch (error) {
        console.error('Error al sincronizar desde HOLA:', error);
    }
    return getInventory();
}

// ========================
// FUNCIONES AUXILIARES
// ========================

function formatCurrencyUSD(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(value);
}

// Inicialización
console.log('✅ API cargada');
console.log('📦 Productos:', getInventory().length);
console.log('💾 Ventas:', getSales().length);


