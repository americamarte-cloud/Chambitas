# Chambita$ - Marketplace de Servicios

Una aplicación web moderna de contratación de servicios (marketplace de chambitas) construida con **React**, **Tailwind CSS** y **Web3** (MetaMask).

## 🎨 Características

### Tipos de Usuario
- **Clientes**: Pueden buscar y contratar servicios profesionales
- **Proveedores**: Pueden ofrecer sus servicios y recibir propuestas

### Funcionalidades Principales

#### Para Clientes
- 🔍 **Búsqueda de Servicios**: Encuentra profesionales por categoría, ubicación y calificación
- 👤 **Perfiles Detallados**: Ve portafolios, reseñas y calificaciones de proveedores
- 💬 **Chat en Tiempo Real**: Comunícate directamente con proveedores
- 💰 **Pagos con MetaMask**: Realiza pagos seguros usando criptomonedas
- ⭐ **Sistema de Calificaciones**: Califica y revisa servicios completados

#### Para Proveedores
- 📝 **Creación de Perfil**: Formulario multi-paso para configurar tu perfil profesional
- 📸 **Portafolio**: Muestra tus trabajos anteriores
- 📋 **Gestión de Propuestas**: Acepta o rechaza solicitudes de servicio
- 💵 **Recepción de Pagos**: Confirma pagos recibidos a través de MetaMask

### Tecnologías

- **React 18** - Framework de UI
- **React Router 6** - Navegación
- **Tailwind CSS 3** - Estilos y diseño
- **Lucide React** - Iconos modernos
- **Ethers.js** - Integración Web3
- **Vite** - Build tool y dev server

## 🎨 Paleta de Colores

### Primario (Azul)
- 50: `#f0f9ff`
- 500: `#0ea5e9`
- 600: `#0284c7` (Principal)
- 700: `#0369a1`

### Secundario (Púrpura)
- 50: `#faf5ff`
- 500: `#a855f7`
- 600: `#9333ea`

## 🚀 Instalación

### Prerrequisitos
- Node.js 16+ 
- npm o yarn
- *(Opcional) MetaMask para pruebas reales - La app funciona sin MetaMask como demo visual*

### Pasos

1. **Clonar el repositorio**
```bash
cd /home/chelo/Dev/hack
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
hack/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Barra de navegación
│   ├── pages/
│   │   ├── Login.jsx           # Inicio de sesión con MetaMask
│   │   ├── Register.jsx        # Registro y selección de tipo de usuario
│   │   ├── SearchServices.jsx  # Búsqueda de servicios (Cliente)
│   │   ├── ViewProfile.jsx     # Vista de perfil detallado (Cliente)
│   │   ├── CreateProfile.jsx   # Creación de perfil (Proveedor)
│   │   ├── Proposals.jsx       # Gestión de propuestas (Proveedor)
│   │   └── Chat.jsx           # Chat y gestión de servicio
│   ├── App.jsx                 # Configuración de rutas
│   ├── main.jsx               # Punto de entrada
│   └── index.css              # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🖥️ Pantallas

### 1. Login/Registro
- Conexión con MetaMask
- Selección de tipo de usuario (Cliente/Proveedor)
- Diseño minimalista y centrado

### 2. Buscar Oficio (Cliente)
- Barra de búsqueda prominente
- Filtros por categoría, ubicación, precio, calificación
- Grid de cards con proveedores
- Preview: foto, nombre, oficio, rating, precio

### 3. Crear Perfil (Proveedor)
- Formulario multi-paso (4 pasos)
- Información básica, servicios, portafolio, tarifas
- Preview en tiempo real del perfil
- Indicadores de progreso

### 4. Ver Perfiles (Cliente)
- Detalle completo del proveedor
- Galería de trabajos anteriores
- Reseñas y calificaciones
- Botón "Solicitar Servicio"
- Estadísticas y disponibilidad

### 5. Ver Propuestas (Proveedor)
- Lista de solicitudes recibidas
- Estados: pendiente/aceptada/rechazada/completada
- Filtros por estado
- Acciones: aceptar/rechazar/ver chat

### 6. Chat + Gestión de Servicio
- Chat en tiempo real
- Panel lateral con detalles del servicio
- Botón "Aprobar y Pagar" (MetaMask) - Cliente
- Botón "Confirmar Pago Recibido" - Proveedor
- Sistema de calificación (estrellas + comentario)

## 🎯 Características de Diseño

### Componentes Reutilizables
- `.btn-primary` - Botón principal
- `.btn-secondary` - Botón secundario
- `.btn-outline` - Botón con borde
- `.card` - Tarjeta con sombra
- `.input-field` - Campo de entrada
- `.badge` - Etiqueta/insignia

### Animaciones
- `animate-fade-in` - Aparición suave
- `animate-slide-up` - Deslizamiento hacia arriba
- `animate-pulse-slow` - Pulso lento

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid adaptativo
- Menú hamburguesa en móvil

## 🔐 Integración Web3

### Modo Demo (Actual)
La aplicación actualmente funciona en **modo demostración visual**:
- ✅ No requiere MetaMask instalado
- ✅ Genera direcciones de wallet falsas automáticamente
- ✅ Simula transacciones y pagos
- ✅ Perfecto para presentaciones y pruebas de UI

### MetaMask (Opcional)
Para implementar Web3 real, MetaMask se puede usar para:
- Autenticación de usuarios
- Identificación única (wallet address)
- Procesamiento de pagos

### Flujo de Pago (Simulado)
1. Cliente aprueba el servicio
2. Click en "Aprobar y Pagar con MetaMask"
3. Simula procesamiento (2 segundos)
4. Transacción "procesada"
5. Proveedor confirma recepción
6. Cliente califica el servicio

## 📝 Notas Importantes

### Solo UI/Frontend
Este proyecto es **solo la interfaz visual**. No incluye:
- Backend/API
- Base de datos
- Lógica de smart contracts
- Procesamiento real de pagos

### Datos Mock
Todos los datos (proveedores, propuestas, mensajes) son simulados para demostración.

### Para Producción
Para usar en producción necesitarías:
1. Backend API (Node.js, Python, etc.)
2. Base de datos (PostgreSQL, MongoDB, etc.)
3. Smart contracts en Ethereum/Polygon
4. Sistema de autenticación robusto
5. Almacenamiento de imágenes (AWS S3, Cloudinary)
6. Sistema de mensajería en tiempo real (Socket.io, Firebase)

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🎨 Personalización

### Cambiar Colores
Edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Tus colores aquí
      }
    }
  }
}
```

### Agregar Nuevas Categorías
Edita `SearchServices.jsx`:

```javascript
const categories = [
  'Todos', 'Plomería', 'Tu Nueva Categoría'
]
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Creado con ❤️ para el hackathon

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**¡Disfruta construyendo con Chambita$!** 🚀

