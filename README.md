# 🕯️ Isavelita - E-commerce de Productos Artesanales

Tienda online de productos naturales y artesanales, especializada en velas aromáticas, moldes 3D y decoración en cemento.

## 📋 Descripción

**Isavelita** es un e-commerce desarrollado con React que permite a los usuarios navegar por un catálogo de productos artesanales, filtrar por categorías, ver detalles de cada producto y gestionar un carrito de compras.

El proyecto utiliza **Firebase Firestore** como base de datos para almacenar y consultar los productos en tiempo real, y **Context API** para el manejo del estado global del carrito.

---

## ✨ Funcionalidades

### 🛍️ Catálogo de Productos
- ✅ Listado dinámico de productos desde Firestore
- ✅ Filtrado por categorías (Velas, Moldes 3D, Decoración)
- ✅ Vista de detalle individual de cada producto
- ✅ Imágenes optimizadas con lazy loading

### 🛒 Carrito de Compras
- ✅ Agregar productos con cantidad personalizada
- ✅ Validación de stock disponible
- ✅ Visualización de productos agregados
- ✅ Cálculo automático de subtotales y total
- ✅ Eliminar productos individuales
- ✅ Vaciar carrito completo
- ✅ Badge con cantidad total de items en el navbar

### 🧭 Navegación
- ✅ Navegación SPA (Single Page Application) sin recargas
- ✅ Rutas dinámicas con React Router
- ✅ Página de inicio
- ✅ Página "Acerca de"
- ✅ Página 404 para rutas no encontradas

### 🎨 Experiencia de Usuario
- ✅ Loaders animados durante la carga de datos
- ✅ Mensajes condicionales (carrito vacío, producto no encontrado, etc.)
- ✅ Diseño responsive optimizado para 1080p
- ✅ Animación de hamster corriendo mientras carga
- ✅ Interfaz intuitiva y moderna

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| **React** | 19.1.1 | Librería principal para UI |
| **React Router DOM** | 7.9.1 | Navegación y rutas |
| **Firebase** | 11.1.0 | Backend y base de datos |
| **Firestore** | - | Base de datos NoSQL |
| **Vite** | 5.4.11 | Build tool y dev server |
| **Context API** | - | Manejo de estado global |
| **CSS3** | - | Estilos personalizados |

---

## 📁 Estructura del Proyecto

```
/
├── src/
│   ├── Components/
│   │   ├── About.jsx              # Página "Acerca de"
│   │   ├── Cart.jsx               # Vista del carrito
│   │   ├── CartItem.jsx           # Item individual del carrito
│   │   ├── CartWidget.jsx         # Widget del carrito en navbar
│   │   ├── Error.jsx              # Página 404
│   │   ├── Home.jsx               # Página de inicio
│   │   ├── Item.jsx               # Card de producto
│   │   ├── ItemCount.jsx          # Contador de cantidad
│   │   ├── ItemDetail.jsx         # Detalle del producto
│   │   ├── ItemDetailContainer.jsx # Contenedor de detalle
│   │   ├── ItemList.jsx           # Lista de productos
│   │   ├── ItemListContainer.jsx  # Contenedor de lista
│   │   ├── Layout.jsx             # Layout con navbar
│   │   ├── Loader.jsx             # Componente de carga
│   │   └── Styles.css             # Estilos globales
│   ├── context/
│   │   └── CartContext.jsx        # Context API del carrito
│   ├── firebase/
│   │   ├── config.js              # Configuración de Firebase
│   │   └── productService.js      # Servicios de Firestore
│   ├── App.jsx                    # Componente principal
│   ├── App.css                    # Estilos de App
│   ├── index.css                  # Estilos globales
│   └── main.jsx                   # Punto de entrada
├── public/                        # Archivos estáticos
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Componentes Principales

### ItemListContainer
Componente contenedor que obtiene los productos de Firestore y maneja el filtrado por categorías.

### ItemDetailContainer
Componente contenedor que obtiene un producto específico por ID desde Firestore.

### ItemCount
Componente que permite seleccionar la cantidad de unidades a agregar al carrito, con validaciones de stock.

### CartContext
Context API que maneja el estado global del carrito con las siguientes funciones:
- `addToCart(product, quantity)` - Agregar producto
- `removeFromCart(productId)` - Eliminar producto
- `clearCart()` - Vaciar carrito
- `getTotalItems()` - Obtener cantidad total de items
- `getTotalPrice()` - Obtener precio total
