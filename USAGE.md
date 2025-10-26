# Guía de Uso - Chambita$ Marketplace

## 🚀 Inicio Rápido

### 💡 Modo Demo

**¡Buenas noticias!** Esta aplicación funciona en **modo demostración visual**.

✅ **NO necesitas MetaMask instalado**
✅ **NO necesitas criptomonedas**
✅ **Todo funciona de inmediato**

La aplicación simula automáticamente:
- Conexión de wallet
- Direcciones blockchain
- Transacciones y pagos

### 1. Instalación de MetaMask (Opcional)

Si quieres implementar Web3 real en el futuro:

1. Ve a [metamask.io](https://metamask.io)
2. Descarga la extensión para tu navegador
3. Crea una wallet o importa una existente
4. Asegúrate de tener algo de ETH para transacciones

### 2. Primer Uso

#### Como Cliente:
```
1. Abre la aplicación → http://localhost:3000
2. Click en "Conectar con MetaMask"
3. Autoriza la conexión en MetaMask
4. Selecciona "Soy Cliente"
5. ¡Listo! Ahora puedes buscar servicios
```

#### Como Proveedor:
```
1. Abre la aplicación → http://localhost:3000
2. Click en "Conectar con MetaMask"
3. Autoriza la conexión en MetaMask
4. Selecciona "Soy Proveedor"
5. Completa tu perfil profesional
6. Empieza a recibir propuestas
```

## 📱 Flujos de Usuario

### Flujo del Cliente

#### 1. Buscar un Servicio
```
Búsqueda → Filtros → Ver Perfiles → Solicitar Servicio
```

**Pasos detallados:**
1. Usa la barra de búsqueda para encontrar servicios
2. Aplica filtros (ubicación, calificación, verificados)
3. Navega por las categorías
4. Click en una card para ver el perfil completo

#### 2. Contratar un Proveedor
```
Ver Perfil → Solicitar Servicio → Completar Formulario → Enviar
```

**Información requerida:**
- Descripción del servicio
- Fecha preferida
- Presupuesto estimado

#### 3. Gestionar el Servicio
```
Chat → Coordinar Detalles → Aprobar Trabajo → Pagar → Calificar
```

**En el chat puedes:**
- Enviar mensajes de texto
- Adjuntar archivos/imágenes
- Ver detalles del servicio
- Realizar el pago cuando el trabajo esté completo

#### 4. Realizar Pago
```
"Aprobar y Pagar" → MetaMask se abre → Confirmar transacción → Esperar confirmación
```

**Importante:**
- Asegúrate de tener suficiente ETH para gas fees
- Revisa el monto antes de confirmar
- La transacción puede tardar unos minutos

#### 5. Calificar Servicio
```
Después del pago → Modal de calificación → Seleccionar estrellas → Escribir reseña → Enviar
```

### Flujo del Proveedor

#### 1. Crear Perfil
```
Registro → Información Básica → Servicios → Portafolio → Tarifas → Guardar
```

**Paso 1 - Información Básica:**
- Foto de perfil
- Nombre completo
- Teléfono
- Email
- Ubicación

**Paso 2 - Servicios y Experiencia:**
- Selecciona tus servicios (múltiple)
- Años de experiencia
- Descripción detallada

**Paso 3 - Portafolio:**
- Sube fotos de trabajos anteriores
- Mínimo 3-6 imágenes recomendado

**Paso 4 - Tarifas y Disponibilidad:**
- Tarifa por hora
- Días disponibles
- Vista previa del perfil

#### 2. Gestionar Propuestas
```
Propuestas → Revisar Detalles → Aceptar/Rechazar → Chat
```

**Estados de propuestas:**
- 🟡 **Pendiente**: Nueva solicitud, requiere acción
- 🔵 **Aceptada**: Propuesta aceptada, coordina en chat
- 🟢 **Completada**: Servicio terminado y pagado
- 🔴 **Rechazada**: Propuesta rechazada

#### 3. Comunicación
```
Propuesta Aceptada → Chat → Coordinar → Realizar Trabajo → Confirmar Pago
```

#### 4. Confirmar Pago
```
Cliente paga → Notificación → "Confirmar Pago Recibido" → Servicio completado
```

## 🎨 Componentes UI

### Botones

```jsx
// Botón Principal
<button className="btn-primary">
  Acción Principal
</button>

// Botón Secundario
<button className="btn-secondary">
  Acción Secundaria
</button>

// Botón con Borde
<button className="btn-outline">
  Acción Alternativa
</button>
```

### Cards

```jsx
<div className="card">
  {/* Contenido de la tarjeta */}
</div>
```

### Inputs

```jsx
<input 
  type="text" 
  className="input-field" 
  placeholder="Tu texto aquí"
/>
```

### Badges

```jsx
<span className="badge bg-primary-100 text-primary-700">
  Etiqueta
</span>
```

## 🎯 Mejores Prácticas

### Para Clientes

✅ **Hacer:**
- Describe claramente lo que necesitas
- Proporciona fotos si es posible
- Comunica tu presupuesto desde el inicio
- Revisa el perfil y reseñas antes de contratar
- Califica honestamente después del servicio

❌ **Evitar:**
- Solicitudes vagas sin detalles
- Cambiar constantemente los requisitos
- No responder mensajes del proveedor
- Retrasar el pago después del trabajo completado

### Para Proveedores

✅ **Hacer:**
- Completa tu perfil al 100%
- Sube fotos de calidad de tus trabajos
- Responde rápido a las propuestas
- Sé claro con tus tarifas y disponibilidad
- Mantén comunicación constante
- Entrega trabajo de calidad

❌ **Evitar:**
- Perfil incompleto o sin fotos
- Aceptar más trabajos de los que puedes manejar
- Cambiar precios después de acordar
- No actualizar el estado del trabajo

## 🔧 Personalización

### Cambiar Avatar Predeterminado

En los componentes, busca:
```jsx
src={provider.image}
```

Y reemplaza con tu URL de imagen.

### Agregar Nuevos Servicios

En `SearchServices.jsx`:
```javascript
const categories = [
  'Todos', 
  'Plomería', 
  'Electricista',
  // Agrega aquí tus nuevas categorías
  'Mecánica',
  'Tecnología'
]
```

### Modificar Colores del Tema

En `tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#TU_COLOR_AQUI',
  }
}
```

## 🐛 Solución de Problemas

### La aplicación funciona sin problemas 🎉

**Modo Demo Visual:** La aplicación ya no requiere MetaMask, por lo que los errores comunes relacionados con Web3 ya no ocurren.

### Si algo no funciona

**Problema:** Alguna funcionalidad no responde

**Solución:**
1. Refresca la página (F5)
2. Limpia el caché del navegador
3. Revisa la consola del navegador (F12) para errores JavaScript
4. Asegúrate de que el servidor esté corriendo (`npm run dev`)

### ¿Quieres implementar Web3 real?

Si necesitas conectar MetaMask de verdad, revisa los archivos:
- `src/pages/Login.jsx` - Función `connectWallet()`
- `src/pages/Register.jsx` - Función `connectWallet()`
- `src/pages/Chat.jsx` - Función `handleApproveAndPay()`

Descomenta el código original y usa `window.ethereum` para interactuar con MetaMask.

### Los estilos no se aplican

**Causa:** Tailwind no compiló correctamente

**Solución:**
```bash
# Detén el servidor
Ctrl + C

# Limpia y reinicia
rm -rf node_modules
npm install
npm run dev
```

## 📊 Métricas y Analytics

### Datos que podrías rastrear:

**Para Clientes:**
- Servicios buscados
- Proveedores contactados
- Servicios contratados
- Calificaciones dadas

**Para Proveedores:**
- Propuestas recibidas
- Tasa de aceptación
- Servicios completados
- Calificación promedio
- Ingresos totales

## 🔐 Seguridad

### Recomendaciones:

1. **Nunca compartas tu frase semilla de MetaMask**
2. **Verifica las transacciones antes de confirmar**
3. **Usa redes de prueba (testnet) para desarrollo**
4. **Implementa rate limiting en producción**
5. **Valida todas las entradas del usuario**
6. **Usa HTTPS en producción**

## 🚀 Próximos Pasos

Para llevar esto a producción:

1. **Backend API**
   - Node.js + Express
   - Base de datos (PostgreSQL)
   - Autenticación JWT

2. **Smart Contracts**
   - Solidity para contratos
   - Desplegar en Polygon/Ethereum
   - Sistema de escrow para pagos

3. **Almacenamiento**
   - AWS S3 para imágenes
   - IPFS para descentralización

4. **Tiempo Real**
   - Socket.io para chat
   - Notificaciones push

5. **Testing**
   - Jest para unit tests
   - Cypress para E2E tests

6. **Deploy**
   - Vercel/Netlify para frontend
   - AWS/DigitalOcean para backend

## 📞 Soporte

¿Necesitas ayuda? 

- 📧 Email: soporte@chambitas.com
- 💬 Discord: [Tu servidor]
- 🐦 Twitter: [@chambitas]

---

**¡Feliz codificación!** 🎉

