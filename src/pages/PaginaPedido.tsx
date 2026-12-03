import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { estilos } from "../components/estilos"
import ListaPedidos from "../components/ListaPedidos"
import { useApp } from "../context/useApp"

function PaginaPedido() {
    const { idReserva } = useParams<{ idReserva: string }>()
    const { reservas, productos, categorias, pedidos, crearPedido } = useApp()
    const [cantidades, setCantidades] = useState<Record<number, number>>({})
    const [categoria, setCategoria] = useState<number>(0) // 0 = todas

    const reserva = reservas.find((r) => r.idReserva === Number(idReserva))
    if (!reserva) return <p className="py-12 text-center text-gray-500">Reserva no encontrada</p>

    const visibles = productos.filter((p) => categoria === 0 || p.categorias.includes(categoria))
    const items = productos
        .map((p) => ({ idProducto: p.idProducto, cantidad: cantidades[p.idProducto] ?? 0 }))
        .filter((i) => i.cantidad > 0)
    const total = productos.reduce((suma, p) => suma + p.precio * (cantidades[p.idProducto] ?? 0), 0)

    function handlePedir(id: number) {
        crearPedido(id, items)
        setCantidades({})
    }

    return (
        <div className={estilos.pagina}>
            <Link to="/mis-reservas" className="text-sm font-semibold text-sky-700 hover:text-sky-900">← Volver</Link>
            <h1 className={`mt-4 ${estilos.titulo}`}>Pedido a la habitación — {reserva.nombreHuesped}</h1>

            <select value={categoria} onChange={(e) => setCategoria(Number(e.target.value))} className={estilos.input} aria-label="Categoría">
                <option value={0}>Todas las categorías</option>
                {categorias.map((c) => <option key={c.idCategoria} value={c.idCategoria}>{c.nombre}</option>)}
            </select>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {visibles.map((p) => (
                    <div key={p.idProducto} className={estilos.tarjeta}>
                        <h3 className="font-bold text-gray-900">{p.nombre}</h3>
                        <p className="text-sm text-gray-600">{p.descripcion}</p>
                        <p className="mt-2 font-semibold">Bs. {p.precio}</p>
                        <label className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                            Cantidad
                            <input
                                type="number"
                                min={0}
                                value={cantidades[p.idProducto] ?? 0}
                                onChange={(e) => setCantidades({ ...cantidades, [p.idProducto]: Math.max(0, Math.floor(Number(e.target.value))) })}
                                className={`w-20 ${estilos.input}`}
                            />
                        </label>
                    </div>
                ))}
            </div>

            <div className="my-4 flex items-center justify-end gap-4">
                <span className="text-lg font-bold">Total: Bs. {total}</span>
                <button onClick={() => handlePedir(reserva.idReserva)} disabled={items.length === 0} className={`${estilos.boton} disabled:opacity-50`}>
                    Confirmar pedido
                </button>
            </div>

            <h2 className="mb-2 text-lg font-bold text-gray-900">Pedidos de esta reserva</h2>
            <ListaPedidos pedidos={pedidos.filter((p) => p.idReserva === reserva.idReserva)} />
        </div>
    )
}

export default PaginaPedido
