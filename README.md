# Tienda Austro — Catálogo Artesanal

Sitio web desarrollado con **Astro** para exhibir productos artesanales del Austro ecuatoriano, incluyendo catálogo con ilustraciones SVG personalizadas, página informativa y componentes reutilizables.

## Estructura del proyecto

- `docs/analisis-semana8.pdf`: Análisis de layout en 5 zonas (Header, Menú, Grilla de productos, Tarjeta de producto y Footer) comparando Zara y De Prati.
- `src/components/Navbar.astro`: Barra de navegación con estado activo entre páginas.
- `src/components/ProductoCard.astro`: Tarjeta de producto con ilustraciones SVG a medida por categoría/tipo.
- `src/components/Beneficio.astro`: Componente reutilizable con props (`icono`, `titulo`, `texto`) empleado en la sección Nosotros.
- `src/components/Footer.astro`: Pie de página del sitio.
- `src/layouts/Layout.astro`: Plantilla base compartida.
- `src/pages/index.astro`: Página principal con el catálogo de productos.
- `src/pages/nosotros.astro`: Página sobre la tienda con tres instancias del componente `Beneficio`.

## Comandos principales

```bash
npm install      
npm run dev      
npm run build    
npm run preview  

##Despliegue 
https://austro-tienda2.vercel.app

