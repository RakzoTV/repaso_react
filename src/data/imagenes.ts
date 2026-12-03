import hab1 from "../assets/habitaciones/hab1.jpg"
import hab2 from "../assets/habitaciones/hab2.jpg"
import hab3 from "../assets/habitaciones/hab3.jpg"
import hab4 from "../assets/habitaciones/hab4.jpg"
import type { Habitacion } from "../types/types"

// Imagen por defecto de las habitaciones de ejemplo (imagen === null)
const porDefecto: Record<number, string> = { 1: hab4, 2: hab2, 3: hab3 }

export function imagenDe(habitacion: Habitacion): string {
    return habitacion.imagen ?? porDefecto[habitacion.idHabitacion] ?? hab1
}
