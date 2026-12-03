// Datos de ejemplo mientras el front no está conectado al backend.
import type { Categoria, DetalleHabitacion, DetallePedido, Habitacion, Pedido, Producto, Reserva, Usuario } from "../types/types"

export interface Datos {
    habitaciones: Habitacion[]
    detalles: DetalleHabitacion[]
    reservas: Reserva[]
    categorias: Categoria[]
    productos: Producto[]
    pedidos: Pedido[]
    detallesPedido: DetallePedido[]
    usuarios: Usuario[]
}

const usuarioBase = { intentosFallidos: 0, bloqueadoHasta: null, debeCambiarPassword: false }

export const datosIniciales: Datos = {
    habitaciones: [
        { idHabitacion: 1, nombre: "Habitación Individual Confort", tipo: "individual", precioPorNoche: 250, capacidad: 1, imagen: null, descripcion: "Ideal para viajeros solos, con escritorio y wifi de alta velocidad." },
        { idHabitacion: 2, nombre: "Habitación Doble Estándar", tipo: "doble", precioPorNoche: 400, capacidad: 2, imagen: null, descripcion: "Cama matrimonial o dos camas individuales, vista a la ciudad." },
        { idHabitacion: 3, nombre: "Suite Presidencial", tipo: "suite", precioPorNoche: 900, capacidad: 4, imagen: null, descripcion: "Sala de estar separada, jacuzzi y vista panorámica." },
    ],
    detalles: [
        { idDetalleHabitacion: 1, idHabitacion: 1, tipo_cama: "Individual", cantidad_camas: 1, vista: "Jardín", tiene_wifi: true },
        { idDetalleHabitacion: 2, idHabitacion: 2, tipo_cama: "Matrimonial", cantidad_camas: 1, vista: "Ciudad", tiene_wifi: true },
        { idDetalleHabitacion: 3, idHabitacion: 3, tipo_cama: "King", cantidad_camas: 2, vista: "Panorámica", tiene_wifi: true },
    ],
    reservas: [],
    categorias: [
        { idCategoria: 1, nombre: "Bebidas" },
        { idCategoria: 2, nombre: "Comidas" },
    ],
    productos: [
        { idProducto: 1, nombre: "Café", precio: 15, descripcion: "Café americano recién hecho", categorias: [1] },
        { idProducto: 2, nombre: "Jugo natural", precio: 18, descripcion: "Jugo de fruta de temporada", categorias: [1] },
        { idProducto: 3, nombre: "Sándwich", precio: 28, descripcion: "Sándwich de pollo con papas", categorias: [2] },
    ],
    pedidos: [],
    detallesPedido: [],
    usuarios: [
        { ...usuarioBase, idUsuario: 1, username: "admin", email: "admin@hotel.com", password: "admin123", roles: ["ADMIN"] },
        { ...usuarioBase, idUsuario: 2, username: "huesped", email: "huesped@hotel.com", password: "huesped123", roles: ["USUARIO"] },
    ],
}
