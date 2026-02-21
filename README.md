# Catálogo de Productos

Este es un catálogo de productos personal construido con React + Vite.

## 📁 Estructura de Archivos

### Archivo de Productos
Los productos se definen en el archivo `public/products.json`. Cada producto tiene la siguiente estructura:

```json
{
  "id": 1,
  "nombre": "Nombre del Producto",
  "descripcion": "Descripción detallada del producto",
  "precio": 15.99,
  "talla": ["S", "M", "L", "XL"],
  "color": ["Blanco", "Negro", "Gris"],
  "imagen": "nombre-imagen.jpg",
  "stock": true
}
```

### Imágenes de Productos
Coloca las imágenes de tus productos en la carpeta `public/images/`. El nombre del archivo debe coincidir con el campo `imagen` en el JSON.

Por ejemplo, si tu producto tiene `"imagen": "camiseta-basica.jpg"`, debes colocar el archivo en:
```
public/images/camiseta-basica.jpg
```

## 🚀 Cómo Usar

### 1. Agregar Nuevos Productos

Edita el archivo `public/products.json` y agrega un nuevo objeto con la información del producto:

```json
{
  "id": 7,
  "nombre": "Tu Producto",
  "descripcion": "Descripción de tu producto",
  "precio": 29.99,
  "talla": ["M", "L"],
  "color": ["Azul"],
  "imagen": "tu-producto.jpg",
  "stock": true
}
```

### 2. Agregar Imágenes

1. Coloca tu imagen en `public/images/`
2. Asegúrate de que el nombre coincida con el campo `imagen` en el JSON
3. Formatos soportados: JPG, PNG, WebP, etc.

### 3. Campos Personalizados

Puedes agregar campos personalizados a tus productos según tus necesidades. Los campos actuales son:

- `id`: Identificador único (número)
- `nombre`: Nombre del producto (texto)
- `descripcion`: Descripción detallada (texto)
- `precio`: Precio del producto (número)
- `talla`: Array de tallas disponibles
- `color`: Array de colores disponibles
- `imagen`: Nombre del archivo de imagen (texto)
- `stock`: Disponibilidad (true/false)

## 🎨 Características

- ✅ Diseño responsive (se adapta a móviles y tablets)
- ✅ Búsqueda de productos en tiempo real
- ✅ Filtros por disponibilidad
- ✅ Indicadores de stock
- ✅ Animaciones suaves
- ✅ Interfaz moderna y atractiva

## 💻 Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📝 Notas

- Si una imagen no se encuentra, se mostrará un placeholder automático
- Los productos sin stock se marcan visualmente
- La búsqueda funciona por nombre y descripción
- El diseño es completamente responsivo

## 🎯 Personalización

Para cambiar los colores o estilos:
- Estilos del catálogo: `src/components/ProductCatalog.css`
- Estilos de las tarjetas: `src/components/ProductCard.css`
- Estilos globales: `src/index.css`

