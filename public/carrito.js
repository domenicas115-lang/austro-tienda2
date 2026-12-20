const CLAVE_CARRITO = 'tienda_austro_carrito';

export function obtenerCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch {
    return [];
  }
}

export function guardarCarrito(items) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('carrito:actualizado', { detail: items }));
}

export function agregarAlCarrito(producto, cantidad = 1) {
  const carrito = obtenerCarrito();
  const indice = carrito.findIndex((item) => item.id === producto.id);

  if (indice >= 0) {
    carrito[indice].cantidad += cantidad;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: Number(producto.precio) || 0,
      imagen: producto.imagen || '',
      cantidad,
    });
  }

  guardarCarrito(carrito);
  return carrito;
}

export function totalUnidades() {
  return obtenerCarrito().reduce((acc, item) => acc + item.cantidad, 0);
}