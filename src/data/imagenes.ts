import { API_URL } from "../api/cliente"
import hab1 from "../assets/habitaciones/hab1.jpg"
import type { Habitacion } from "../types/types"


export function imagenDe(habitacion: Habitacion): string {
    const { imagen } = habitacion
    
    if(!imagen) return hab1

    if(imagen.startsWith("http")) return imagen

    return `${API_URL}/uploads/${imagen}`
}
