export const categorias = [
  { slug: "ceramica", nombre: "Cerámica" },
  { slug: "textiles", nombre: "Textiles" },
  { slug: "joyeria", nombre: "Joyería" },
];

export const artesanos = [
  {
    slug: "maria-quizhpi",
    nombre: "María Quizhpi",
    oficio: "Alfarería vidriada de Cuenca",
    bio: "Taller familiar enfocado en piezas utilitarias torneadas a mano.",
  },
  {
    slug: "carlos-llivisaca",
    nombre: "Carlos Llivisaca",
    oficio: "Tejido en telar de cintura",
    bio: "Elaboración de piezas textiles con tintes naturales.",
  },
];

export const productos = [
  {
    id: "taza-barro-01",
    nombre: "Taza de Barro Austro",
    precio: 14.5,
    categoriaSlug: "ceramica",
    categoriaNombre: "Cerámica",
    artesanoSlug: "maria-quizhpi",
    descripcion: "Taza esmaltada a mano, ideal para café de altura.",
  },
  {
    id: "bufanda-lana-02",
    nombre: "Bufanda Tejida a Mano",
    precio: 28.0,
    categoriaSlug: "textiles",
    categoriaNombre: "Textiles",
    artesanoSlug: "carlos-llivisaca",
    descripcion: "Tejido suave en lana con acabados tradicionales.",
  },
  {
    id: "jarra-ceramica-03",
    nombre: "Jarra Ceremonial del Sur",
    precio: 32.0,
    categoriaSlug: "ceramica",
    categoriaNombre: "Cerámica",
    artesanoSlug: "maria-quizhpi",
    descripcion: "Producto nuevo de edición limitada con esmalte mate.",
  },
  {
    id: "camino-mesa-04",
    nombre: "Camino de Mesa Gualaceo",
    precio: 35.0,
    categoriaSlug: "textiles",
    categoriaNombre: "Textiles",
    artesanoSlug: "carlos-llivisaca",
    descripcion: "Producto nuevo tejido en telar tradicional.",
  },
];