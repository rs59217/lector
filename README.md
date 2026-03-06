# 📱 Lector de Códigos de Barras - Móvil

Un lector de códigos de barras **para móvil** con **cámara** y **modo oscuro**.

## ✨ Características

✅ **Escaneo con Cámara**
- Usa la cámara del móvil
- Detección automática de códigos
- Input manual si es necesario

✅ **Interfaz Móvil**
- Optimizada para teléfono
- Sin carrito, solo venta directa
- Botones grandes y accesibles

✅ **Modo Oscuro Profesional**
- Diseño moderno oscuro
- Colores cyan y verde neón
- Perfecto para ambientes oscuros

✅ **Sincronización HOLA**
- Vende → automáticamente descuenta stock en HOLA
- Botón de sincronización manual

## 🚀 Usar

```bash
cd hola2/barcode-reader
python -m http.server 8000
```

Abre en móvil: **http://localhost:8000**

## 📖 Cómo Usar

### En Móvil:

1. **Abre la app**
   - Permitir acceso a cámara cuando pida

2. **Apunta el código**
   - Centra el código de barras en la línea roja
   - Se escanea automáticamente

3. **Confirma la cantidad**
   - Usa + y − si necesitas más de 1
   - O ingresa manualmente

4. **Vende**
   - Click en "CONFIRMAR VENTA"
   - Se descuenta del stock automáticamente

5. **Repite**
   - Vuelve a escanear siguiente código

### Entrada Manual:

- Escribe código en la barra inferior
- Presiona Enter

## 💾 Códigos Disponibles

| Código | Producto | Precio |
|--------|----------|--------|
| 000001 | Laptop Dell | $1,299.99 |
| 000002 | iPhone 15 | $999.99 |
| 000003 | Camiseta | $29.99 |
| 000004 | Samsung TV | $599.99 |
| 000005 | Audífonos | $249.99 |

## 🌙 Modo Oscuro

- ✅ Activado por defecto
- Colores: Cyan (#00d4ff), Verde (#00ff88)
- Fondo: Azul oscuro (#0a0e27)

## 🔄 Sincronización

**Automática:**
- Cada venta se sincroniza a HOLA
- Stock se actualiza en tiempo real

**Manual:**
- Botón 🔄 en header
- Actualiza desde HOLA cuando sea necesario

## 📱 Compatibilidad

- ✅ iPhones (iOS 13+)
- ✅ Android
- ✅ Tablets
- ✅ Navegadores con soporte de cámara

## ⚙️ Requisitos

- Navegador moderno (Chrome, Safari, Firefox)
- Permiso de acceso a cámara
- Conexión a internet (para sincronización)

## � Archivos

```
barcode-reader/
├── index.html      # Interfaz móvil
├── js/
│   ├── api.js     # Sincronización
│   └── camera.js  # Escaneo con cámara
├── css/
│   └── styles.css # Modo oscuro
└── README.md      # Este archivo
```

---

**Versión**: 2.0.0 (Mobile + Camera)  
**Última actualización**: Marzo 2026

