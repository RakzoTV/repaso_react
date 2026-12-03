import { API_URL } from "../api/cliente"
import hab1 from "../assets/habitaciones/hab1.jpg"
import type { Habitacion } from "../types/types"


export function imagenDe(habitacion: Habitacion): string {
    return habitacion.imagen ? `${API_URL}/uploads/${habitacion.imagen}` : hab1
}
