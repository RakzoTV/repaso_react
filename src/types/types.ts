// Los nombres de los campos son los mismos que en las entidades del backend,
// para que al conectar la API no haya que renombrar nada.
// Ojo: MySQL devuelve las columnas decimal (precioPorNoche) como string,
// al conectar habrá que convertirlas con Number().

export type TipoHabitacion = "individual" | "doble" | "suite"

export interface DetalleHabitacion {
  idDetalleHabitacion: number
  idHabitacion: number
  tipo_cama: string
  cantidad_camas: number
  vista: string
  tiene_wifi: boolean
}

export interface Habitacion {
  idHabitacion: number
  nombre: string
  tipo: TipoHabitacion
  precioPorNoche: number
  capacidad: number
  descripcion: string
  imagen: string | null
}

export interface Reserva {
  idReserva: number
  idHabitacion: number
  nombreHuesped: string
  fechaCheckIn: string
  fechaCheckOut: string
  cantidadHuespedes: number
  precioTotal: number
}

export interface Categoria {
  idCategoria: number
  nombre: string
}

export interface Producto {
  idProducto: number
  nombre: string
  precio: number
  descripcion: string
  categorias: number[] // ids de categoría (tabla producto_categoria)
}

export type EstadoPedido = "en proceso" | "entregado" | "cancelado"

export interface Pedido {
  idPedido: number
  idReserva: number
  fechaPedido: string
  estado: EstadoPedido
}

export interface DetallePedido {
  idDetallePedido: number
  idPedido: number
  idProducto: number
  cantidad: number
  precio_unitario: number
}

export type TipoRol = "ADMIN" | "USUARIO"

export interface Usuario {
  idUsuario: number
  username: string
  email: string
  password: string // solo porque es simulado: el front real nunca la recibe
  roles: TipoRol[]
  intentosFallidos: number
  bloqueadoHasta: number | null
  debeCambiarPassword: boolean
}
