import type { Habitacion } from "../types/types";
import { api } from "./cliente";

export interface DatosHabitacion {
    nombre: string
    tipo: string
    precioPorNoche: number
    capacidad: number
    descripcion: string
}

function convertirDecimales(habitacion: Habitacion): Habitacion {
    return {
        ...habitacion,
        precioPorNoche: Number(habitacion.precioPorNoche)
    }
}

// GET localhost:3001/api/habitaciones
export async function obtenerHabitaciones() {
    const { data } = await api.get<Habitacion[]>("/habitacion")
    return data.map(convertirDecimales)
}

// GET localhost:3001/api/habitaciones/:id
export async function obtenerHabitacion(id: number){
    const { data } = await api.get<Habitacion>(`/habitacion/${id}`)
    return convertirDecimales(data)
}

// POST localhost:3001/api/habitaciones (es multipart/form-data)
export async function crearHabitacion(datos: DatosHabitacion, imagen: File | null) {
    const formData = new FormData()
    formData.append("nombre", datos.nombre)
    formData.append("tipo", datos.tipo)
    formData.append("precioPorNoche", String(datos.precioPorNoche))
    formData.append("capacidad", String(datos.capacidad))
    formData.append("descripcion", datos.descripcion)
    if(imagen){
        formData.append("imagen", imagen)
    }

    const { data } = await api.post<Habitacion>("/habitacion", formData)
    return data

}

// PATCH localhost:3001/api/habitaciones/:id
export async function actualizarHabitacion(id: number, datos: DatosHabitacion){
    const { data } = await api.patch<Habitacion>(`/habitacion/${id}`, datos)
    return data 
}

// DELETE localhost:3001/api/habitaciones/:id
export async function eliminarHabitacion(id: number){
    await api.delete(`/habitacion/${id}`)
}