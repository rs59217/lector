# 📚 Índice de Documentación

## 🎯 Para Usuarios

### 👤 Empezar Rápido
- **[QUICK-START.md](QUICK-START.md)** ⚡  
  *Guía rápida: 4 pasos para empezar a escanear*
  - Cómo iniciar servidor
  - Primeros pasos en móvil
  - Consejos básicos

### 📖 Documentación Completa
- **[README.md](README.md)** 📖  
  *Guía completa del proyecto*
  - ¿Qué es?
  - Características
  - Cómo usar
  - Códigos disponibles
  - Sincronización con HOLA

### 🆘 Resolver Problemas
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** 🔧  
  *Solución de problemas comunes*
  - Problemas de cámara
  - Problemas de escaneo
  - Problemas de venta
  - Sincronización
  - Errores técnicos

---

## 👨‍💻 Para Desarrolladores

### 📋 Referencia de Código
- **[API_REFERENCE.md](API_REFERENCE.md)** 🔌  
  *Documentación técnica completa*
  - Funciones disponibles
  - Estructura de datos
  - LocalStorage keys
  - Integración HOLA
  - Ejemplos de uso

### 📝 Historial de Cambios
- **[CHANGELOG.md](CHANGELOG.md)** 📝  
  *Registro de versiones*
  - v2.0.0: Mobile + Camera
  - v1.0.0: Versión inicial
  - Cambios de API
  - Decisiones de diseño

---

## 🗂️ Estructura del Proyecto

```
barcode-reader/
├── 📄 index.html              # Interfaz móvil
├── 📁 js/
│   ├── api.js                # Datos y sincronización
│   └── camera.js             # Escaneo y UI
├── 📁 css/
│   └── styles.css            # Dark mode
└── 📁 docs/
    ├── README.md             # Este archivo
    ├── QUICK-START.md        # Inicio rápido
    ├── TROUBLESHOOTING.md    # Problemas
    ├── API_REFERENCE.md      # Referencia técnica
    ├── CHANGELOG.md          # Historial
    └── INDEX.md              # Índice (aquí)
```

---

## 🎯 Rutas Rápidas por Necesidad

### "Quiero empezar YA"
→ [QUICK-START.md](QUICK-START.md)

### "No me funciona algo"
→ [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### "Quiero entender cómo funciona"
→ [README.md](README.md) → [API_REFERENCE.md](API_REFERENCE.md)

### "¿Cambió algo respecto a antes?"
→ [CHANGELOG.md](CHANGELOG.md)

### "Necesito la referencia de funciones"
→ [API_REFERENCE.md](API_REFERENCE.md)

### "Quiero ver todo documentado"
→ Este archivo

---

## ⏱️ Tiempo de Lectura Estimado

| Documento | Público | Tiempo |
|-----------|---------|--------|
| QUICK-START | Usuarios | 5 min ⚡ |
| README | Todos | 10 min 📖 |
| TROUBLESHOOTING | Usuarios | 15 min 🔧 |
| API_REFERENCE | Devs | 20 min 🔌 |
| CHANGELOG | Devs | 10 min 📝 |
| INDEX | Todos | 3 min 📚 |

**Total**: Todos directo = 15 min, Lectura completa = 60 min

---

## 🔑 Conceptos Clave

### 📱 Interfaz Móvil
- Scanner con cámara (ZXing.js)
- Vista de detalles del producto
- Tabla de preços y stock
- Controles de cantidad

### 🌙 Modo Oscuro
- Colores neón: Cyan + Verde
- Fondo azul muy oscuro (#0a0e27)
- Optimizado para tiendas/bajo contraste

### 💰 Proceso de Venta
1. Escanea código → 2. Muestra producto → 3. Ajusta cantidad → 4. Vende → 5. Descuenta stock

### 🔄 Sincronización
- Automática: cada venta
- Manual: botón 🔄
- Bidireccional: lee y escribe en HOLA

### 💾 Almacenamiento
- **localStorage**: productos, ventas, historial
- **No-backend**: todo cliente
- **HOLA sync**: opcional pero recomendado

---

## 🎨 Características Principales

✅ **Escaneo con cámara**  
Usa ZXing.js para detectar códigos automáticamente

✅ **Entrada manual**  
Escribe el código si el escaneo falla

✅ **Modo oscuro**  
Colores neón para visibilidad en tienda

✅ **Sincronización HOLA**  
Stock automáticamente descuenta en ambas apps

✅ **Interfaz minimalista**  
Diseño mobile-first, solo lo necesario

✅ **Sin carrito**  
Una venta a la vez para máxima velocidad

---

## 🚀 Versión Actual

**v2.0.0** - Mobile + Camera  
*Última actualización: Marzo 2026*

### ¿Qué hay de nuevo en v2.0?

- 📷 **Cámara**: Escaneo automático con ZXing
- 📱 **Mobile**: Interfaz completamente rediseñada
- 🌙 **Dark mode**: Tema oscuro con neón
- ✂️ **Simplificado**: Eliminadas vistas innecesarias

[Ver cambios completos→](CHANGELOG.md)

---

## 💡 Tips & Tricks

### Para Usuarios
1. La cámara funciona mejor con buena iluminación
2. Mantén el código a 5-10cm de la cámara
3. Usa entrada manual como respaldo
4. Sincroniza regularmente con HOLA
5. Guarda el servidor corriendo: `python -m http.server 8000`

### Para Desarrolladores
1. Abre DevTools (F12) para ver errores
2. localStorage es tu amigo para debugging
3. Prueba entrada manual antes de cámara
4. Mobile chrome >= 50, Safari >= 13, Firefox >= 25
5. HTTPS necesario para cámara en producción

---

## 🆘 Soporte Rápido

### Problema | Solución
---|---
Cámara no funciona | [Troubleshooting → Cámara](TROUBLESHOOTING.md#-problemas-de-cámara)
El código no se reconoce | [Troubleshooting → Escaneo](TROUBLESHOOTING.md#-problemas-de-escaneo)
No sincroniza | [Troubleshooting → Sincronización](TROUBLESHOOTING.md#-problemas-de-sincronización)
¿Cómo uso la API? | [API Reference](API_REFERENCE.md)
¿Qué cambió? | [Changelog](CHANGELOG.md)

---

## 🔗 Enlaces Externos

- **ZXing.js**: [GitHub](https://github.com/zxing-js/library)
- **Font Awesome**: [Website](https://fontawesome.com/)
- **MDN LocalStorage**: [Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **getUserMedia API**: [MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

---

## 📞 Contacto & Feedback

Si tienes:
- **Bug**: Verifica [TROUBLESHOOTING.md](TROUBLESHOOTING.md) primero
- **Pregunta**: Consulta [README.md](README.md) o [API_REFERENCE.md](API_REFERENCE.md)
- **Feature request**: Descrito en [CHANGELOG.md](CHANGELOG.md) bajo "futuras"

---

## 📄 Licencia & Créditos

**Desarrollado**: Marzo 2026  
**Stack**: HTML5 + CSS3 + JavaScript vanilla  
**Librerías**: ZXing.js, Font Awesome  
**Almacenamiento**: LocalStorage API  
**Sincronización**: HOLA Project

---

## 🗺️ Roadmap Futuro

- [ ] **v2.1**: Exportación CSV de ventas
- [ ] **v2.2**: Service Worker (offline mode)
- [ ] **v2.3**: WebSocket real-time sync
- [ ] **v3.0**: PWA installable

[Todos los cambios →](CHANGELOG.md#🗺️-mapa-de-migraciones)

---

**Bienvenido al Lector de Códigos de Barras Móvil** 🎉

*Empieza aquí: [QUICK-START.md](QUICK-START.md)*

