import { Link, useNavigate } from "react-router-dom";
import { estilos } from "../components/estilos";
import { useApp } from "../context/useApp";

function PaginaMisReservas() {
    const { reservas, habitaciones, eliminarReserva } = useApp()
    const navigate = useNavigate();

    return (
        <div className={estilos.pagina}>
            <button
                onClick={() => navigate("/")}
                className="mb-4 text-sm font-semibold text-sky-700 hover:text-sky-900"
            >
                ← Volver
            </button>

            {reservas.length === 0 ? (
                <p className="py-12 text-center text-gray-500">No tienes reservas</p>
            ) : (
                <>
                    <h1 className={estilos.titulo}>Mis Reservas</h1>
                    <div className="overflow-x-auto rounded-xl bg-white shadow-md">
                        <table className={estilos.tabla}>
                            <thead>
                                <tr className={estilos.filaCabecera}>
                                    {["ID", "Habitación", "Huésped", "Check In", "Check Out", "Cantidad", "Precio Total", "Acciones"].map((c) => (
                                        <th key={c} className={estilos.celda}>{c}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {reservas.map((r) => (
                                    <tr key={r.idReserva} className="border-b border-gray-100 last:border-0">
                                        <td className={estilos.celda}>{r.idReserva}</td>
                                        <td className={estilos.celda}>{habitaciones.find((h) => h.idHabitacion === r.idHabitacion)?.nombre}</td>
                                        <td className="px-4 py-3 font-medium text-gray-900">{r.nombreHuesped}</td>
                                        <td className={estilos.celda}>{r.fechaCheckIn}</td>
                                        <td className={estilos.celda}>{r.fechaCheckOut}</td>
                                        <td className={estilos.celda}>{r.cantidadHuespedes}</td>
                                        <td className="px-4 py-3 font-semibold text-gray-900">Bs. {r.precioTotal}</td>
                                        <td className={estilos.celda}>
                                            <div className="flex gap-2">
                                                <Link to={`/mis-reservas/${r.idReserva}/pedido`} className={estilos.botonPequeno}>Pedidos</Link>
                                                <button onClick={() => eliminarReserva(r.idReserva)} className={estilos.botonPeligro}>Eliminar</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    )
}

export default PaginaMisReservas;
