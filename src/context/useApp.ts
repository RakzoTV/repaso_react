import { createContext, useContext } from "react"
import type { Datos } from "../data/datosIniciales"
import type { DetalleHabitacion, EstadoPedido, Habitacion, Producto, Reserva, TipoRol } from "../types/types"
import type { UsuarioSesion } from "../api/token"

// null = todo salió bien; un string = mensaje de error para mostrar
export type Resultado = string | null

export type NuevaHabitacion = Omit<Habitacion, "idHabitacion">
export type DatosDetalle = Omit<DetalleHabitacion, "idDetalleHabitacion" | "idHabitacion">
export type ItemPedido = { idProducto: number; cantidad: number }

export interface AppContextValue extends Datos {

    // auth
    usuarioActual: UsuarioSesion | null
    login: (email: string, password: string, turnsTileToken: string) => Promise<Resultado>
    logout: () => void
    register: (username: string, email: string, password: string) => Resultado
    changePassword: (passwordActual: string, newPassword: string) => Resultado
    sendRecoveryCode: (email: string) => string | null // devuelve el código (simula el correo)
    verifyCode: (email: string, codigo: string) => Resultado
    resetPassword: (email: string, codigo: string, newPassword: string) => Resultado

    // usuarios y roles
    resetPasswordAdmin: (idUsuario: number) => string
    asignarRol: (idUsuario: number, rol: TipoRol) => void
    revocarRol: (idUsuario: number, rol: TipoRol) => void

    // habitaciones y reservas
    guardarHabitacion: (habitacion: NuevaHabitacion, detalle: DatosDetalle, idHabitacion?: number) => void
    eliminarHabitacion: (idHabitacion: number) => Resultado
    agregarReserva: (reserva: Omit<Reserva, "idReserva">) => void
    eliminarReserva: (idReserva: number) => void

    // productos, categorías y pedidos
    guardarProducto: (producto: Omit<Producto, "idProducto">, idProducto?: number) => void
    eliminarProducto: (idProducto: number) => Resultado
    agregarCategoria: (nombre: string) => void
    eliminarCategoria: (idCategoria: number) => void
    crearPedido: (idReserva: number, items: ItemPedido[]) => void
    cambiarEstadoPedido: (idPedido: number, estado: EstadoPedido) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
    const contexto = useContext(AppContext)
    if (!contexto) throw new Error("useApp debe usarse dentro de AppProvider")
    return contexto
}
