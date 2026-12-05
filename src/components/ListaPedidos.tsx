import { useApp } from "../context/useApp"
import type { EstadoPedido, Pedido } from "../types/types"
import { estilos } from "./estilos"

const colores: Record<EstadoPedido, string> = {
    "en proceso": "bg-amber-100 text-amber-700",
    entregado: "bg-emerald-100 text-emerald-700",
    cancelado: "bg-red-100 text-red-700",
}

// editable = el admin puede cambiar el estado
function ListaPedidos({ pedidos, editable = false }: { pedidos: Pedido[]; editable?: boolean }) {
    const { detallesPedido, productos, reservas, cambiarEstadoPedido } = useApp()

    if (pedidos.length === 0) return <p className="py-6 text-center text-gray-500">No hay pedidos</p>

    return (
        <div className="flex flex-col gap-4">
            {pedidos.map((pedido) => {
                const items = detallesPedido.filter((d) => d.idPedido === pedido.idPedido)
                const total = items.reduce((suma, d) => suma + d.cantidad * d.precio_unitario, 0)
                const reserva = reservas.find((r) => r.idReserva === pedido.idReserva)

                return (
                    <div key={pedido.idPedido} className={estilos.tarjeta}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-bold text-gray-900">
                                Pedido #{pedido.idPedido} · Reserva #{pedido.idReserva} ({reserva?.nombreHuesped})
                            </h3>
                            {editable ? (
                                <select
                                    value={pedido.estado}
                                    onChange={(e) => cambiarEstadoPedido(pedido.idPedido, e.target.value as EstadoPedido)}
                                    className={estilos.input}
                                    aria-label="Estado del pedido"
                                >
                                    {Object.keys(colores).map((estado) => <option key={estado}>{estado}</option>)}
                                </select>
                            ) : (
                                <span className={`rounded-full px-2 py-1 text-xs font-semibold uppercase ${colores[pedido.estado]}`}>
                                    {pedido.estado}
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-gray-500">{new Date(pedido.fechaPedido).toLocaleString("es-BO")}</p>
                        <ul className="mt-2 text-sm text-gray-600">
                            {items.map((d) => (
                                <li key={d.idDetallePedido}>
                                    {d.cantidad} × {productos.find((p) => p.idProducto === d.idProducto)?.nombre} — Bs. {d.cantidad * d.precio_unitario}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-2 text-right font-bold text-gray-900">Total: Bs. {total}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default ListaPedidos
