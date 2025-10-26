# Guía de Diseño - Chambita$ Marketplace

## 🎨 Paleta de Colores

### Colores Primarios (Azul)

Usados para acciones principales, enlaces y elementos destacados.

```css
primary-50:  #f0f9ff  /* Fondos muy claros */
primary-100: #e0f2fe  /* Fondos claros, badges */
primary-200: #bae6fd  /* Bordes suaves */
primary-300: #7dd3fc  /* Estados hover suaves */
primary-400: #38bdf8  /* Elementos secundarios */
primary-500: #0ea5e9  /* Color base */
primary-600: #0284c7  /* 🎯 COLOR PRINCIPAL - Botones, enlaces */
primary-700: #0369a1  /* Estados hover, énfasis */
primary-800: #075985  /* Textos oscuros */
primary-900: #0c4a6e  /* Máximo contraste */
```

**Uso:**
- Botones principales: `bg-primary-600 hover:bg-primary-700`
- Enlaces: `text-primary-600 hover:text-primary-700`
- Badges informativos: `bg-primary-100 text-primary-700`
- Fondos de sección: `bg-primary-50`

### Colores Secundarios (Púrpura)

Usados para diferenciación y elementos especiales.

```css
secondary-50:  #faf5ff  /* Fondos muy claros */
secondary-100: #f3e8ff  /* Fondos claros */
secondary-200: #e9d5ff  /* Bordes suaves */
secondary-300: #d8b4fe  /* Estados hover */
secondary-400: #c084fc  /* Elementos secundarios */
secondary-500: #a855f7  /* Color base */
secondary-600: #9333ea  /* 🎯 COLOR SECUNDARIO */
secondary-700: #7e22ce  /* Estados hover */
secondary-800: #6b21a8  /* Textos oscuros */
secondary-900: #581c87  /* Máximo contraste */
```

**Uso:**
- Diferenciación de proveedores: `bg-secondary-100`
- Badges especiales: `bg-secondary-100 text-secondary-700`
- Gradientes: `from-primary-50 to-secondary-50`

### Colores de Estado

#### Éxito (Verde)
```css
green-50:  #f0fdf4
green-100: #dcfce7
green-500: #22c55e  /* Verificado, completado */
green-600: #16a34a
green-700: #15803d
```

**Uso:**
- Badge "Verificado": `bg-green-500 text-white`
- Mensajes de éxito: `bg-green-50 border-green-200 text-green-700`

#### Advertencia (Amarillo)
```css
yellow-50:  #fefce8
yellow-100: #fef9c3
yellow-400: #facc15  /* Estrellas, ratings */
yellow-600: #ca8a04
yellow-700: #a16207
```

**Uso:**
- Estrellas de rating: `text-yellow-400 fill-current`
- Badges pendientes: `bg-yellow-100 text-yellow-700`

#### Error (Rojo)
```css
red-50:  #fef2f2
red-100: #fee2e2
red-500: #ef4444
red-600: #dc2626  /* Rechazado, errores */
red-700: #b91c1c
```

**Uso:**
- Mensajes de error: `bg-red-50 border-red-200 text-red-800`
- Badges rechazados: `bg-red-100 text-red-700`
- Botón rechazar: `border-red-300 text-red-600 hover:bg-red-50`

#### Información (Azul)
```css
blue-50:  #eff6ff
blue-100: #dbeafe
blue-600: #2563eb  /* Aceptado, en progreso */
blue-700: #1d4ed8
```

**Uso:**
- Badges aceptados: `bg-blue-100 text-blue-700`
- Notas informativas: `bg-blue-50 border-blue-200 text-blue-800`

### Colores Neutros (Grises)

```css
gray-50:  #f9fafb  /* Fondo de página */
gray-100: #f3f4f6  /* Fondos secundarios */
gray-200: #e5e7eb  /* Bordes suaves */
gray-300: #d1d5db  /* Bordes normales */
gray-400: #9ca3af  /* Iconos deshabilitados */
gray-500: #6b7280  /* Texto secundario */
gray-600: #4b5563  /* Texto normal */
gray-700: #374151  /* Texto importante */
gray-800: #1f2937  /* Texto muy importante */
gray-900: #111827  /* 🎯 TEXTO PRINCIPAL */
```

**Uso:**
- Fondo de página: `bg-gray-50`
- Texto principal: `text-gray-900`
- Texto secundario: `text-gray-600`
- Bordes: `border-gray-300`
- Iconos: `text-gray-400`

## 📐 Espaciado

### Sistema de Espaciado (Tailwind)

```
0    = 0px
1    = 4px
2    = 8px
3    = 12px
4    = 16px   ⭐ Espaciado base
5    = 20px
6    = 24px   ⭐ Espaciado entre secciones
8    = 32px   ⭐ Espaciado grande
12   = 48px
16   = 64px
```

**Uso común:**
- Padding de cards: `p-6` (24px)
- Margen entre elementos: `mb-4` (16px)
- Espaciado de secciones: `py-8` (32px vertical)
- Gap en grids: `gap-6` (24px)

## 🔤 Tipografía

### Tamaños de Texto

```css
text-xs:   12px  /* Badges, timestamps */
text-sm:   14px  /* Texto secundario */
text-base: 16px  /* ⭐ Texto normal */
text-lg:   18px  /* Subtítulos */
text-xl:   20px  /* Títulos de cards */
text-2xl:  24px  /* Títulos de sección */
text-3xl:  30px  /* Títulos de página */
text-4xl:  36px  /* ⭐ Títulos principales */
text-5xl:  48px  /* Hero titles */
```

### Pesos de Fuente

```css
font-normal:   400  /* Texto normal */
font-medium:   500  /* Énfasis suave */
font-semibold: 600  /* ⭐ Botones, subtítulos */
font-bold:     700  /* ⭐ Títulos */
```

### Ejemplos de Uso

```jsx
{/* Título principal de página */}
<h1 className="text-4xl font-bold text-gray-900">
  Título Principal
</h1>

{/* Subtítulo */}
<p className="text-xl text-gray-600">
  Subtítulo descriptivo
</p>

{/* Título de sección */}
<h2 className="text-2xl font-bold text-gray-900">
  Sección
</h2>

{/* Texto normal */}
<p className="text-base text-gray-700">
  Contenido normal
</p>

{/* Texto secundario */}
<span className="text-sm text-gray-600">
  Información adicional
</span>
```

## 🎭 Componentes de Diseño

### Cards

```jsx
{/* Card básica */}
<div className="card">
  {/* Contenido */}
</div>

{/* Card con hover */}
<div className="card hover:shadow-xl transition-shadow duration-300">
  {/* Contenido */}
</div>

{/* Card con gradiente */}
<div className="card bg-gradient-to-br from-primary-50 to-secondary-50">
  {/* Contenido */}
</div>
```

**Propiedades:**
- Background: `bg-white`
- Border radius: `rounded-xl` (12px)
- Shadow: `shadow-md`
- Padding: `p-6` (24px)

### Botones

```jsx
{/* Botón principal */}
<button className="btn-primary">
  Acción Principal
</button>

{/* Botón secundario */}
<button className="btn-secondary">
  Acción Secundaria
</button>

{/* Botón con outline */}
<button className="btn-outline">
  Acción Alternativa
</button>

{/* Botón con icono */}
<button className="btn-primary flex items-center space-x-2">
  <Icon className="w-5 h-5" />
  <span>Texto</span>
</button>
```

**Propiedades:**
- Padding: `py-3 px-6`
- Border radius: `rounded-lg`
- Font: `font-semibold`
- Transition: `transition-all duration-200`

### Inputs

```jsx
{/* Input básico */}
<input 
  type="text" 
  className="input-field" 
  placeholder="Texto..."
/>

{/* Input con icono */}
<div className="relative">
  <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
  <input 
    type="text" 
    className="input-field pl-10" 
  />
</div>

{/* Textarea */}
<textarea 
  className="input-field resize-none" 
  rows={4}
/>
```

**Propiedades:**
- Width: `w-full`
- Padding: `px-4 py-3`
- Border: `border border-gray-300`
- Border radius: `rounded-lg`
- Focus: `focus:ring-2 focus:ring-primary-500`

### Badges

```jsx
{/* Badge básico */}
<span className="badge bg-primary-100 text-primary-700">
  Etiqueta
</span>

{/* Badge con icono */}
<span className="badge bg-green-100 text-green-700 flex items-center space-x-1">
  <CheckCircle className="w-4 h-4" />
  <span>Verificado</span>
</span>
```

**Propiedades:**
- Display: `inline-flex items-center`
- Padding: `px-3 py-1`
- Border radius: `rounded-full`
- Font: `text-sm font-medium`

## ✨ Animaciones

### Clases de Animación

```css
/* Aparición suave */
.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

/* Deslizamiento hacia arriba */
.animate-slide-up {
  animation: slideUp 0.4s ease-out;
}

/* Pulso lento */
.animate-pulse-slow {
  animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

### Transiciones

```jsx
{/* Transición básica */}
<div className="transition-all duration-200">
  {/* Contenido */}
</div>

{/* Transición de color */}
<button className="transition-colors duration-200">
  Botón
</button>

{/* Transición de sombra */}
<div className="transition-shadow duration-300">
  Card
</div>

{/* Transición de transform */}
<div className="transition-transform duration-200 hover:scale-105">
  Elemento con zoom
</div>
```

## 📱 Responsive Design

### Breakpoints

```css
sm:  640px   /* Tablets pequeñas */
md:  768px   /* ⭐ Tablets */
lg:  1024px  /* ⭐ Desktop */
xl:  1280px  /* Desktop grande */
2xl: 1536px  /* Desktop extra grande */
```

### Ejemplos de Uso

```jsx
{/* Grid responsive */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Items */}
</div>

{/* Texto responsive */}
<h1 className="text-3xl md:text-4xl lg:text-5xl">
  Título
</h1>

{/* Padding responsive */}
<div className="px-4 md:px-6 lg:px-8">
  {/* Contenido */}
</div>

{/* Flex responsive */}
<div className="flex flex-col md:flex-row gap-4">
  {/* Items */}
</div>

{/* Ocultar/mostrar en mobile */}
<div className="hidden md:block">
  {/* Solo visible en desktop */}
</div>

<div className="md:hidden">
  {/* Solo visible en mobile */}
</div>
```

## 🎯 Patrones de Diseño

### Hero Section

```jsx
<div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16 px-4">
  <div className="max-w-4xl mx-auto text-center">
    <h1 className="text-4xl md:text-5xl font-bold mb-4">
      Título Principal
    </h1>
    <p className="text-xl text-primary-100 mb-8">
      Subtítulo descriptivo
    </p>
    {/* CTA */}
  </div>
</div>
```

### Grid de Cards

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <div key={item.id} className="card hover:shadow-xl transition-shadow">
      {/* Contenido */}
    </div>
  ))}
</div>
```

### Modal

```jsx
<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
  <div className="bg-white rounded-2xl max-w-lg w-full p-6 animate-slide-up">
    {/* Contenido del modal */}
  </div>
</div>
```

### Tabs

```jsx
<div className="flex space-x-4 border-b border-gray-200">
  {tabs.map(tab => (
    <button
      key={tab.id}
      className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
        activeTab === tab.id
          ? 'border-primary-600 text-primary-600'
          : 'border-transparent text-gray-600 hover:text-gray-900'
      }`}
    >
      {tab.label}
    </button>
  ))}
</div>
```

## 🖼️ Imágenes

### Avatar

```jsx
{/* Avatar redondo */}
<img 
  src={avatarUrl} 
  alt="Avatar" 
  className="w-12 h-12 rounded-full object-cover"
/>

{/* Avatar con border */}
<img 
  src={avatarUrl} 
  alt="Avatar" 
  className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-xl"
/>
```

### Imágenes de Portafolio

```jsx
<img 
  src={imageUrl} 
  alt="Portfolio" 
  className="w-full h-48 object-cover rounded-lg"
/>
```

### Placeholder para imágenes

Usa servicios como:
- `https://i.pravatar.cc/150?img=12` - Avatares
- `https://images.unsplash.com/photo-...` - Fotos profesionales
- `https://via.placeholder.com/400x300` - Placeholders

## 🎨 Iconos

### Lucide React

```jsx
import { Icon } from 'lucide-react'

{/* Icono básico */}
<Icon className="w-5 h-5 text-gray-600" />

{/* Icono con color */}
<Icon className="w-6 h-6 text-primary-600" />

{/* Icono grande */}
<Icon className="w-8 h-8 text-gray-900" />
```

### Iconos Comunes

- `Briefcase` - Logo, servicios
- `User` - Perfil, cliente
- `Wrench` - Proveedor, herramientas
- `Search` - Búsqueda
- `Star` - Rating, favoritos
- `MapPin` - Ubicación
- `Calendar` - Fecha
- `DollarSign` - Precio
- `MessageSquare` - Chat, mensajes
- `CheckCircle` - Éxito, verificado
- `XCircle` - Error, rechazado
- `AlertCircle` - Advertencia
- `Wallet` - MetaMask, pagos

## 📏 Contenedores

### Max Width Containers

```jsx
{/* Contenedor estrecho (formularios) */}
<div className="max-w-md mx-auto">
  {/* Contenido */}
</div>

{/* Contenedor medio (contenido) */}
<div className="max-w-4xl mx-auto">
  {/* Contenido */}
</div>

{/* Contenedor ancho (grids) */}
<div className="max-w-6xl mx-auto">
  {/* Contenido */}
</div>

{/* Contenedor muy ancho */}
<div className="max-w-7xl mx-auto">
  {/* Contenido */}
</div>
```

## 🎭 Estados

### Hover

```jsx
<button className="hover:bg-primary-700 hover:shadow-lg transition-all">
  Botón
</button>
```

### Focus

```jsx
<input className="focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
```

### Disabled

```jsx
<button 
  disabled 
  className="disabled:opacity-50 disabled:cursor-not-allowed"
>
  Botón Deshabilitado
</button>
```

### Active

```jsx
<button className="active:scale-95 transition-transform">
  Botón con efecto de click
</button>
```

---

**¡Usa esta guía para mantener consistencia en todo el diseño!** 🎨

