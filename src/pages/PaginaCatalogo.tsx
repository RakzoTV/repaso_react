import { useEffect, useState } from "react";
import CatalogoHabitaciones from "../components/CatalogoHabitaciones";
import FiltrosCatalogo from "../components/FiltrosCatalogo";
import type { Habitacion } from "../types/types";
import { obtenerHabitaciones } from "../api/habitacionService";

function PaginaCatalogo(){
    const [habitaciones, setHabitaciones] = useState<Habitacion[]>([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const [filtro, setFiltro] = useState<{
        tipo: "todos" | "individual" | "doble" | "suite"
        precioMax: number
        capacidadMin: number
    }>({
        tipo: "todos",
        precioMax: 10000,
        capacidadMin: 1
    })

    useEffect(() => {
        obtenerHabitaciones()
        .then((datos) => setHabitaciones(datos))
        .catch((error: Error) => setError(error.message))
        .finally(() => setCargando(false))
    }, [])

    const habitacionesFiltradas = habitaciones.filter((h) =>
        (filtro.tipo === "todos" || h.tipo === filtro.tipo) &&
        (h.precioPorNoche <= filtro.precioMax) &&
        (h.capacidad >= filtro.capacidadMin)
    )

    if(cargando){
        return <p className="py-12 text-center text-gray-500">Cargando habitaciones...</p>
    }
    if(error){
        return <p className="py-12 text-center text-red-500">Error al cargar habitaciones: {error}</p>
    }

    return(
        <>
        <h1 className="pt-8 text-center text-2xl font-bold text-gray-900">Catálogo de Habitaciones</h1>
        <FiltrosCatalogo onFiltrar={setFiltro}/>
        {habitacionesFiltradas.length === 0 ? (
            <p className="py-12 text-center text-gray-500">No hay habitaciones que coincidan con los filtros.</p>
        ) : (
            <CatalogoHabitaciones habitaciones={habitacionesFiltradas} />
        )}
        </>
    )
}

export default PaginaCatalogo;