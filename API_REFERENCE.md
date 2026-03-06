# 📖 Referencia de API

## 🔌 Funciones Disponibles

### `api.js` - Gestión de Datos

#### `getInventory()`
Obtiene el inventario actual.

```javascript
const inventory = getInventory();
// Retorna: Array de productos
// Ejemplo: [
//   { id: 1, name: 'Laptop Dell', price: 1299.99, stock: 15, barcode: '000001' },
//   ...
// ]
```

---

#### `saveInventory(inventory)`
Guarda el inventario actualizado.

```javascript
saveInventory(updatedInventory);
// Parámetro: Array de productos con estructura igual a getInventory()
// Guarda en: localStorage['barcode_inventory']
```

---

#### `getProductByBarcode(barcode)`
Busca un producto por código de barras.

```javascript
const product = getProductByBarcode('000001');
// Parámetro: String, el código de barras
// Retorna: Object con estructura:
// {
//   id: 1,
//   name: 'Laptop Dell',
//   price: 1299.99,
//   stock: 15,
//   barcode: '000001',
//   description: 'Laptop Dell XPS 13...'
// }
// Retorna: null si no encuentra

// Búsqueda case-insensitive: '000001' === '000001'
```

---

#### `updateStock(productId, quantityChange)`
Actualiza el stock de un producto.

```javascript
updateStock(1, -2);  // Reduce stock en 2
updateStock(1, 5);   // Aumenta stock en 5
// Parámetros: 
//   - productId: Number, ID del producto
//   - quantityChange: Number, cambio (+/-) en cantidad
// Retorna: true si sucede, false si error
```

---

#### `createSale(items)`
Procesa una venta.

```javascript
const sale = createSale([
  { product_id: 1, quantity: 2, unit_price: 1299.99 }
]);
// Parámetro: Array de items
// Estructura item: { product_id, quantity, unit_price }
// Retorna: Sale object:
// {
//   id: 'SALE-1234567890',
//   items: [...],
//   total: 2599.98,
//   timestamp: 1234567890,
//   status: 'completed'
// }
// Efectos:
//   - Descuenta stock
//   - Guarda en localStorage['barcode_sales']
//   - Llama syncToHOLA()
```

---

#### `syncToHOLA(inventory)`
Sincroniza inventario a HOLA.

```javascript
syncToHOLA(getInventory());
// Parámetro: Inventory array
// Almacena en: localStorage['HOLA_SYNC_DATA']
// Retorna: void
// Nota: HOLA debe estar abierto en même navegador para leer estos datos
```

---

#### `syncFromHOLA()`
Obtiene datos de HOLA si está disponible.

```javascript
syncFromHOLA();
// Retorna: Updated inventory o null
// Lee desde: localStorage['HOLA_INVENTORY']
// Efecto: Si hay datos de HOLA, actualiza inventario local
// Nota: HOLA debe haber guardado datos primero
```

---

#### `formatCurrencyUSD(amount)`
Formatea un número como moneda USD.

```javascript
formatCurrencyUSD(1299.99);  // Retorna: "$1,299.99"
formatCurrencyUSD(29.99);    // Retorna: "$29.99"
formatCurrencyUSD(0.5);      // Retorna: "$0.50"
// Parámetro: Number
// Retorna: String formateado con $, decimales y miles
```

---

### `camera.js` - Interfaz de Cámara

#### `initializeCamera()`
Inicializa el acceso a la cámara.

```javascript
initializeCamera();
// Efectos:
//   - Solicita permisos de cámara al usuario
//   - Inicia ZXing.BrowserMultiFormatReader
//   - Conecta video stream a elemento #video
//   - Muestra notificación de estado
// Retorna: void
// Lanza evento: 'onDetected' cuando detecta código
```

---

#### `scanCode(barcode)`
Procesa un código escaneado.

```javascript
scanCode('000001');
// Parámetro: String, código de barras detectado
// Efectos:
//   - Busca producto con getProductByBarcode()
//   - Si existe: muestra detalles
//   - Si no existe: muestra error
// Retorna: void
```

---

#### `showProductView(product)`
Muestra la vista de detalles del producto.

```javascript
const product = getProductByBarcode('000001');
showProductView(product);
// Parámetro: Product object
// Efectos:
//   - Oculta scanner
//   - Muestra detalles: nombre, precio, stock, descripción
//   - Muestra controles de cantidad
//   - Muestra botón CONFIRMAR VENTA
// Retorna: void
```

---

#### `goBackToScanner()`
Vuelve a la vista del scanner.

```javascript
goBackToScanner();
// Efectos:
//   - Oculta detalles del producto
//   - Muestra scanner video
//   - Resetea cantidad a 1
//   - Limpia campo de escaneo manual
// Retorna: void
```

---

#### `increaseQty()`
Aumenta en 1 la cantidad.

```javascript
increaseQty();
// Efectos:
//   - qty++ 
//   - Máximo: stock disponible
//   - Actualiza total
// Retorna: void
```

---

#### `decreaseQty()`
Disminuye en 1 la cantidad.

```javascript
decreaseQty();
// Efectos:
//   - qty--
//   - Mínimo: 1
//   - Actualiza total
// Retorna: void
```

---

#### `updateQtyInput(value)`
Actualiza cantidad desde input manual.

```javascript
updateQtyInput(5);  // Nuevo objeto de cantidad
// Parámetro: Number o String (se convierte a número)
// Validación:
//   - Mínimo: 1
//   - Máximo: stock disponible
//   - No negativas
// Retorna: void
```

---

#### `updateTotal()`
Recalcula el total a pagar.

```javascript
updateTotal();
// Currentmente manual, actualiza:
//   - total = quantity × product.price
//   - Muestra en pantalla
// Retorna: void
```

---

#### `processSale()`
Procesa la venta del producto actual.

```javascript
processSale();
// Efectos:
//   - Muestra confirmación: "¿Vender X unidades por $Y.YY?"
//   - Si confirma:
//     · Llama createSale()
//     · Descuenta stock
//     · Muestra notificación exitosa
//     · Vuelve al scanner
//   - Si cancela: no hace nada
// Retorna: void
```

---

#### `syncWithHOLA()`
Sincroniza manualmente con HOLA.

```javascript
syncWithHOLA();  // Botón 🔄 en header
// Efectos:
//   - Intenta syncFromHOLA()
//   - Si hay datos: actualiza inventario
//   - Muestra toast de resultado
//   - También guarda datos locales a HOLA
// Retorna: void
```

---

#### `showToast(message, type)`
Muestra notificación temporal.

```javascript
showToast('¡Venta completada!', 'success');
showToast('Producto no encontrado', 'error');
showToast('Sincronizando...', 'info');

// Tipos disponibles:
//   'success' = Verde (#00ff88)
//   'error' = Rojo (#ff3860)
//   'info' = Cyan (#00d4ff)
//   'warning' = Amarillo (#ffb700)

// Parámetros:
//   - message: String, texto a mostrar
//   - type: String, color/tipo
// Duración: 3000ms (auto-desaparece)
// Retorna: void
```

---

## 🗂️ Estructura de Datos

### Product Object
```javascript
{
  id: Number,              // 1-5
  name: String,            // "Laptop Dell"
  price: Number,           // 1299.99
  stock: Number,           // 0-100
  barcode: String,         // "000001"
  description: String      // Descripción larga
}
```

### Sale Object
```javascript
{
  id: String,              // "SALE-1234567890"
  items: Array,            // [{product_id, quantity, unit_price}]
  total: Number,           // Suma total
  timestamp: Number,       // ms desde epoch
  status: String           // "completed" o "pending"
}
```

### Inventory (localStorage)
```javascript
// localStorage['barcode_inventory']
[
  {id: 1, name: "...", price: 999, stock: 15, barcode: "000001"},
  {id: 2, name: "...", price: 999, stock: 25, barcode: "000002"},
  // ... más productos
]
```

### Sales (localStorage)
```javascript
// localStorage['barcode_sales']
[
  {
    id: "SALE-1234567890",
    items: [{product_id: 1, quantity: 2, unit_price: 1299.99}],
    total: 2599.98,
    timestamp: 1234567890,
    status: "completed"
  },
  // ... más ventas
]
```

---

## 🔗 Integración HOLA

### localStorage Keys Esperados

**Desde Barcode Reader:**
```javascript
localStorage['barcode_inventory']  // Array de productos
localStorage['barcode_sales']      // Historial de ventas
localStorage['HOLA_SYNC_DATA']     // Datos enviados a HOLA
```

**Desde HOLA:**
```javascript
localStorage['HOLA_INVENTORY']     // Inventario actualizado en HOLA
```

### Sincronización Automática

```
Venta en Barcode Reader
    ↓
createSale() descuenta stock
    ↓
syncToHOLA() guarda en localStorage['HOLA_SYNC_DATA']
    ↓
HOLA lee localStorage['HOLA_SYNC_DATA']
    ↓
HOLA actualiza su inventario
```

### Sincronización Manual

```
Usuario hace click en 🔄
    ↓
syncWithHOLA() llama syncFromHOLA()
    ↓
Lee localStorage['HOLA_INVENTORY']
    ↓
Si hay datos: actualiza inventario local
    ↓
Muestra toast con resultado
```

---

## 💾 LocalStorage Reference

### Estructura Completa
```javascript
{
  // Inventario local
  barcode_inventory: [...],
  
  // Historial de ventas
  barcode_sales: [...],
  
  // Datos a sincronizar a HOLA
  HOLA_SYNC_DATA: {...},
  
  // Datos recibidos desde HOLA
  HOLA_INVENTORY: [...]
}
```

### Acceso en Consola (F12)
```javascript
// Ver inventario
JSON.parse(localStorage.getItem('barcode_inventory'))

// Ver ventas
JSON.parse(localStorage.getItem('barcode_sales'))

// Limpiar TODO
localStorage.clear()

// Limpiar solo inventario
localStorage.removeItem('barcode_inventory')
```

---

## 🎨 Constantes de Estilos

### Colores CSS
```css
--bg-dark: #0a0e27           /* Fondo principal */
--bg-light: #111d3c          /* Fondo secundario */
--primary: #00d4ff           /* Cyan brillante */
--primary-dark: #0099cc      /* Cyan oscuro */
--secondary: #1a2555         /* Azul oscuro */
--success: #00ff88           /* Verde neón */
--danger: #ff3860             /* Rojo */
--warning: #ffb700            /* Naranja */
```

### Tipografía
```css
--font-main: 'Segoe UI', sans-serif
--font-mono: 'Courier New', monospace
```

### Espaciado
```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
```

---

## 🚀 Extensión de API

### Para agregar un nuevo producto

```javascript
// En defaults
const newProduct = {
  id: 6,
  name: 'Tu Producto',
  price: 99.99,
  stock: 50,
  barcode: '000006',
  description: 'Descripción aquí'
};

// Guardar
let inventory = getInventory();
inventory.push(newProduct);
saveInventory(inventory);
```

### Para crear eventos personalizados

```javascript
// Escuchar venta exitosa
document.addEventListener('sale-completed', (e) => {
  console.log('Venta:', e.detail.sale);
});

// Disparar (dentro de processSale)
const event = new CustomEvent('sale-completed', { detail: {sale} });
document.dispatchEvent(event);
```

### Para agregar nuevos tipos de notificación

```javascript
// Extender showToast en camera.js
showToast(message, 'custom-type');  // Requiere CSS nuevo
```

---

## ⚠️ Notas Importantes

### Limitaciones

1. **localStorage tiene límite** (~5MB por origen)
   - Cuando se llene, sincroniza a HOLA o exporta

2. **Cámara requiere HTTPS en producción**
   - localhost HTTP funciona para testing
   - En móvil remoto, necesitas SSL

3. **Sincronización requiere mismo navegador**
   - HOLA y Barcode Reader en pestañas diferentes
   - LocalStorage no se comparte entre navegadores

4. **Compatibilidad de navegadores**
   - ZXing necesita webkit moderno
   - IE 11 no soportado

### Mejores Prácticas

1. **Sincroniza regularmente** con HOLA
2. **Exporta datos** por backup
3. **Usa entrada manual** como fallback
4. **Recarga la página** si algo falla
5. **Comprueba console (F12)** para errores

---

**Última actualización**: Marzo 2026  
**Versión**: 2.0.0
