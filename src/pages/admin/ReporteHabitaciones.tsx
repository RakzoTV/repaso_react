import { estilos } from "../../components/estilos"
import { useApp } from "../../context/useApp"

// Vista previa del PDF de GET /api/reporte/habitaciones (mismas columnas).
// Al conectar el backend, el botón abrirá el PDF que genera el servidor.
function ReporteHabitaciones() {
    const { habitaciones } = useApp()

    return (
        <div className={estilos.pagina}>
            <div className="flex justify-end print:hidden">
                <button onClick={() => window.print()} className={estilos.boton}>Imprimir / Guardar PDF</button>
            </div>
            <h1 className="my-4 text-center text-2xl font-bold">Reporte de Habitaciones</h1>
            <p className="mb-4 text-right text-xs text-gray-500">Generado el: {new Date().toLocaleString("es-BO")}</p>
            <table className={estilos.tabla}>
                <thead>
                    <tr className={estilos.filaCabecera}>
                        {["ID", "Nombre", "Tipo", "Precio por Noche (Bs)", "Capacidad"].map((c) => <th key={c} className={estilos.celda}>{c}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {habitaciones.map((h) => (
                        <tr key={h.idHabitacion} className="border-b border-gray-100 even:bg-sky-50">
                            <td className={estilos.celda}>{h.idHabitacion}</td>
                            <td className={estilos.celda}>{h.nombre}</td>
                            <td className={estilos.celda}>{h.tipo}</td>
                            <td className={estilos.celda}>Bs. {h.precioPorNoche}</td>
                            <td className={estilos.celda}>{h.capacidad}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ReporteHabitaciones
