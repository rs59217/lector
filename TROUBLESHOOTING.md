# 🔧 Solución de Problemas

## 📱 Problemas de Cámara

### ❌ "No se ve el feed de la cámara"

**Soluciones:**
1. **Permitir acceso a cámara**
   - Haz click en "Permitir" cuando te lo pida el navegador
   - Settings → Privacidad → Cámara → Permite acceso

2. **Reinicia el navegador**
   ```bash
   1. Cierra la app
   2. Borra cache (Ctrl+Shift+Del)
   3. Vuelve a abrir
   ```

3. **Prueba otro navegador**
   - Chrome: ✅ Mejor compatibilidad
   - Safari (iOS): ✅ Funciona bien
   - Firefox: ✅ También funciona

### ❌ "Permiso denegado a la cámara"

**Soluciones:**
1. **En Android:**
   - Ajustes → Aplicaciones → Chrome → Permisos → Cámara → Permitir

2. **En iOS:**
   - Ajustes → Chrome → Cámara → Permitir

3. **En navegador:**
   - Haz click en 🔒 en barra de dirección
   - Cámara: Permitir → Refrescar página

### ❌ "La cámara está en blanco o negra"

**Soluciones:**
1. Comprueba iluminación (cámara necesita luz)
2. Limpia la lente de la cámara
3. Acerca más el dispositivo
4. Cambia de ángulo

### ❌ "Escanea códigos equivocados"

**Causas:**
- El código está muy lejano
- Iluminación deficiente
- Código impreso borroso

**Soluciones:**
- Acerca más
- Aumenta luz
- Intenta entrada manual

---

## 🔍 Problemas de Escaneo

### ❌ "El código no se reconoce"

**Soluciones:**
1. **Entrada manual** (más confiable):
   - Escribe el código en la barra
   - Presiona Enter

2. **Comprueba el código:**
   - Debe empezar con: `000001`, `000002`, etc.
   - Verifica que sea el código correcto

3. **Intenta en otro ángulo:**
   - Rota el dispositivo
   - Aleja y acerca gradualmente

### ❌ "Escanea el mismo código dos veces"

**Soluciones:**
- El escaneo es rápido, espera un segundo
- Si lo vuelve a escanear, saldrá una notificación

### ❌ "No aparece el producto después de escanear"

**Soluciones:**
1. **Verifica el código:**
   - ¿Exite en la tabla? (000001-000005)
   - ¿Está escrito correctamente?

2. **Comprueba la consola (F12):**
   - Busca mensajes de error
   - Reporta si ves errores

3. **Intenta entrada manual:**
   - Escribe manualmente el código
   - Presiona Enter

---

## 💰 Problemas de Venta

### ❌ "No me deja vender, dice 'Stock insuficiente'"

**Explicación:**
- Hay menos producto del que intentas vender
- Verifica el stock disponible

**Soluciones:**
1. Reduce la cantidad
2. O vende otro producto
3. O sincroniza con HOLA para actualizar stock

### ❌ "El stock no disminuye después de vender"

**Soluciones:**
1. **Actualiza la página:**
   - Presiona F5 o Ctrl+R
   - Vuelve a escanear el producto

2. **Comprueba localStorage:**
   - Abre DevTools (F12)
   - Application → LocalStorage
   - Busca `barcode_inventory`
   - Verifica el valor del stock

3. **Sincroniza:**
   - Haz click en botón 🔄
   - Espera a que sincronice

### ❌ "El total no es correcto"

**Soluciones:**
1. Verifica cantidad escaneada
2. Verifica precio del producto
3. Recalcula manualmente: `Cantidad × Precio = Total`
4. Si aún no coincide, reporta

---

## 🔄 Problemas de Sincronización

### ❌ "No sincroniza con HOLA"

**Causas comunes:**
1. HOLA no está abierto en el mismo navegador
2. Están en IPs/dominios diferentes
3. localStorage no funciona

**Soluciones:**
1. **Abre ambas apps:**
   ```bash
   # Terminal 1: HOLA
   cd hola2/HOLA  # o donde esté HOLA
   python -m http.server 8001
   
   # Terminal 2: Barcode Reader
   cd hola2/barcode-reader
   python -m http.server 8000
   ```

2. **En el navegador:**
   - HOLA: `http://localhost:8001`
   - Barcode: `http://localhost:8000`

3. **En móvil (mismo host):**
   ```
   HOLA:    http://192.168.1.100:8001
   Barcode: http://192.168.1.100:8000
   ```

4. **Verifica localStorage:**
   - F12 → Application → LocalStorage
   - Debe haber: `barcode_inventory`, `HOLA_SYNC_DATA`

### ❌ "Sincroniza pero no trae datos de HOLA"

**Soluciones:**
1. Comprueba que HOLA tenga inventario iniciado
2. Haz una venta en HOLA primero
3. Luego sincroniza en Barcode Reader
4. Verifica que el stock actualice

### ❌ "Pierdo datos al cerrar la app"

**Solución:**
- No se pierden, están en localStorage
- Al reabrir, verás los mismos datos
- Para limpiar: F12 → Application → Borrar todo

---

## ⚙️ Problemas Técnicos

### ❌ "Error: ZXing no está definido"

**Causas:**
- El CDN no cargó correctamente
- Sin conexión a internet

**Soluciones:**
1. Comprueba conexión
2. Recarga la página
3. Prueba en otro navegador
4. Usa entrada manual mientras

### ❌ "La página es muy lenta"

**Soluciones:**
1. **En móvil:**
   - Cierra otras apps
   - Limpia memoria
   - Cierra otras pestañas

2. **En ordenador:**
   - Cierra otros navegadores
   - Borra cache: Ctrl+Shift+Del
   - Reinicia el navegador

3. **En servidor:**
   - Comprueba que Python se ejecute correctamente
   - Reinicia: Ctrl+C, luego `python -m http.server 8000`

### ❌ "Se congela después de varios escaneos"

**Soluciones:**
1. Recarga la página (F5)
2. Cierra y vuelve a abrir el navegador
3. Comprueba espacio en disco
4. Limpia localStorage si está muy lleno

---

## 📊 Problemas de Datos

### ❌ "Se perdió el historico de ventas"

**Recuperación:**
1. **Si acabas de cerrar:**
   - No se pierde, aún está en localStorage
   - Reabre la app

2. **Si borraste localStorage:**
   - No hay recuperación
   - Los datos estaban locales en el navegador

3. **Exporta regularmente:**
   - Abre DevTools (F12)
   - Copia el contenido de localStorage
   - Guarda en un archivo de texto

### ❌ "Dos dispositivos no ven los mismos datos"

**Explicación:**
- localStorage es local por dispositivo
- No se sincroniza entre dispositivos automáticamente

**Soluciones:**
1. Usa HOLA como sincronización central
2. Ambos dispositivos actualizan desde HOLA
3. O sincroniza manualmente entre dispositivos

---

## 🆘 Últimos Recursos

### Si nada funciona:

1. **Limpia completamente localStorage:**
   ```javascript
   // En consola (F12)
   localStorage.clear()
   ```
   Luego recarga la página.

2. **Reinicia todo:**
   - Cierra navegador
   - Mata proceso Python: Ctrl+C
   - Reinicia servidor
   - Reabre en navegador

3. **Verifica archivos:**
   - `index.html` existe
   - `js/api.js` existe
   - `js/camera.js` existe
   - `css/styles.css` existe

4. **Comprueba consola (F12):**
   - Abre tab "Console"
   - ¿Hay errores rojos?
   - Copia el error completo

### Reportar Bug:
Si el problema persiste:
- Abre DevTools (F12)
- Console: copia el error
- Incluye: navegador, OS, qué hacías cuando ocurrió

---

**Última actualización**: Marzo 2026

¿Necesitas más ayuda? Revisa **README.md** o **QUICK-START.md**
