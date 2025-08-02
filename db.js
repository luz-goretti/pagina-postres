// Base de datos de habitaciones
const habitaciones = [
    {
        id: 1,
        nombre: "Pastel 3 Leches",
        descripcion: "pastel relleno  con fresas con 3 leches.",
        imagen: "imagenes/imagen (1).jpeg",
        capacidad: 2,
        camas: "imagenes/imagen (1)",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 2,
        nombre: "Pastel de Chocolate",
        descripcion: "relleno de fresa y durazno .",
        imagen: "imagenes/imagen (2).jpeg",
        capacidad: 2,
        camas: "1 cama king size",
        precio: 180,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Minibar", "Aire acondicionado", "Baño privado con jacuzzi"]
    },
    {
        id: 3,
        nombre: "Suite Ejecutiva",
        descripcion: "Elegante suite con sala de estar separada, ideal para viajeros de negocios o parejas que buscan más espacio.",
        imagen: "imagenes/imagen (3).jpeg",
        capacidad: 2,
        camas: "1 cama king size",
        precio: 250,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Minibar", "Aire acondicionado", "Baño privado con jacuzzi", "Escritorio de trabajo"]
    },
    {
        id: 4,
        nombre: "Suite Presidencial",
        descripcion: "Nuestra suite más exclusiva, con amplio espacio, vistas espectaculares y servicios personalizados.",
        imagen: "imagenes/imagen (4).jpeg",
        capacidad: 4,
        camas: "1 cama king size + 1 sofá cama",
        precio: 450,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Minibar premium", "Aire acondicionado", "Baño privado con sauna", "Sala de estar", "Comedor", "Servicio de mayordomo"]
    },
    {
        id: 5,
        nombre: "Habitación Familiar",
        descripcion: "Amplia habitación diseñada para familias, con espacio suficiente para todos y comodidades pensadas en los más pequeños.",
        imagen: "imagenes/imagen (5).jpeg",
        capacidad: 4,
        camas: "2 camas queen size",
        precio: 200,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado", "Zona de juegos infantiles"]
    },
    {
        id: 6,
        nombre: "Habitación con Vista al Mar",
        descripcion: "Disfruta de impresionantes vistas al mar desde tu habitación, con balcón privado para disfrutar de las puestas de sol.",
        imagen: "imagenes/imagen (6).jpeg",
        capacidad: 2,
        camas: "1 cama king size",
        precio: 220,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Minibar", "Aire acondicionado", "Baño privado", "Balcón privado"]
    },
    {
        id: 7,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (7).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
     {
        id: 8,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (8).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 9,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (9).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 10,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (10).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 11,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (11).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 12,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (12).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 13,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (13).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 14,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (14).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 15,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (15).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 16,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (16).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 17,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (17).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },
    {
        id: 18,
        nombre: "Habitación Estándar",
        descripcion: "Una habitación cómoda y acogedora con todas las comodidades básicas para una estancia placentera.",
        imagen: "imagenes/imagen (18).jpeg",
        capacidad: 2,
        camas: "1 cama queen size",
        precio: 120,
        servicios: ["WiFi gratuito", "TV pantalla plana", "Aire acondicionado", "Baño privado"]
    },


// Base de datos de reservas (simulada)
];

// Base de datos de reservas (simulada)
let reservas = JSON.parse(localStorage.getItem('reservas')) || [];