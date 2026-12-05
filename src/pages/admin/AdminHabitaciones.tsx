import { useState } from "react"
import { estilos } from "../../components/estilos"
import FormularioHabitacion from "../../components/FormularioHabitacion"
import { useApp } from "../../context/useApp"
import { imagenDe } from "../../data/imagenes"

function AdminHabitaciones() {
    const { habitaciones, eliminarHabitacion } = useApp()
    // null = formulario cerrado, "nueva" = creando, número = editando ese id
    const [editando, setEditando] = useState<number | "nueva" | null>(null)
    const [error, setError] = useState<string | null>(null)

    return (
        <div className={estilos.pagina}>
            <div className="flex items-center justify-between">
                <h1 className={estilos.titulo}>Habitaciones</h1>
                <button onClick={() => setEditando("nueva")} className={estilos.boton}>+ Nueva</button>
            </div>

            {editando !== null && (
                <FormularioHabitacion
                    key={editando}
                    habitacion={habitaciones.find((h) => h.idHabitacion === editando)}
                    onTerminar={() => setEditando(null)}
                />
            )}
            {error && <p className={estilos.error}>{error}</p>}

            <div className="overflow-x-auto rounded-xl bg-white shadow-md">
                <table className={estilos.tabla}>
                    <thead>
                        <tr className={estilos.filaCabecera}>
                            {["Imagen", "Nombre", "Tipo", "Precio", "Capacidad", "Acciones"].map((c) => <th key={c} className={estilos.celda}>{c}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {habitaciones.map((h) => (
                            <tr key={h.idHabitacion} className="border-b border-gray-100">
                                <td className={estilos.celda}><img src={imagenDe(h)} alt={h.nombre} className="h-12 w-16 rounded object-cover" /></td>
                                <td className={estilos.celda}>{h.nombre}</td>
                                <td className={estilos.celda}>{h.tipo}</td>
                                <td className={estilos.celda}>Bs. {h.precioPorNoche}</td>
                                <td className={estilos.celda}>{h.capacidad}</td>
                                <td className={estilos.celda}>
                                    <div className="flex gap-2">
                                        <button onClick={() => setEditando(h.idHabitacion)} className={estilos.botonPequeno}>Editar</button>
                                        <button onClick={() => setError(eliminarHabitacion(h.idHabitacion))} className={estilos.botonPeligro}>Eliminar</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AdminHabitaciones
