const productos = [
    {nombre:"Teclado", precio:25, stock:10},
    {nombre:"Ratón", precio:15, stock:0},
    {nombre:"Monitor", precio:180, stock:4},
    {nombre:"Silla", precio:90, stock:0},
    {nombre:"Libreta", precio:3, stock:50}
];

const nombresMayus = productos.map(producto => producto.nombre.toUpperCase());
console.log("Nombres en mayúsculas: ", nombresMayus);

const productosConStock = productos.filter(producto => producto.stock > 0);
console.log("Productos con stock: ", productosConStock);

const valorInventario = productos.reduce((total, producto) => total + producto.precio * producto.stock, 0);
console.log("Total valor del inventario: ", valorInventario);

const productoBarato = productos
    .filter(producto => producto.precio < 50)
    .map(producto => producto.nombre);
console.log("Productos cuyo precio es menor a 50€: ", productoBarato);