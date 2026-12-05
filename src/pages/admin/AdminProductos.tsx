import { useState, type FormEvent } from "react"
import { estilos } from "../../components/estilos"
import { useApp } from "../../context/useApp"

const vacio = { nombre: "", precio: 0, descripcion: "", categorias: [] as number[] }

function AdminProductos() {
    const { productos, categorias, guardarProducto, eliminarProducto, agregarCategoria, eliminarCategoria } = useApp()
    const [form, setForm] = useState(vacio)
    const [idEditando, setIdEditando] = useState<number | undefined>(undefined)
    const [nombreCategoria, setNombreCategoria] = useState("")
    const [error, setError] = useState<string | null>(null)

    function limpiar() {
        setForm(vacio)
        setIdEditando(undefined)
    }

    function handleProducto(e: FormEvent) {
        e.preventDefault()
        guardarProducto(form, idEditando)
        limpiar()
    }

    function handleCategoria(e: FormEvent) {
        e.preventDefault()
        if (!nombreCategoria.trim()) return
        agregarCategoria(nombreCategoria.trim())
        setNombreCategoria("")
    }

    function handleEliminarCategoria(id: number) {
        eliminarCategoria(id)
        setForm((f) => ({ ...f, categorias: f.categorias.filter((c) => c !== id) }))
    }

    function alternarCategoria(id: number) {
        const marcadas = form.categorias.includes(id)
            ? form.categorias.filter((c) => c !== id)
            : [...form.categorias, id]
        setForm({ ...form, categorias: marcadas })
    }

    return (
        <div className={estilos.pagina}>
            <h1 className={estilos.titulo}>Categorías</h1>
            <form onSubmit={handleCategoria} className="mb-3 flex gap-2">
                <input placeholder="Nueva categoría" value={nombreCategoria} onChange={(e) => setNombreCategoria(e.target.value)} className={estilos.input} />
                <button type="submit" className={estilos.boton}>Agregar</button>
            </form>
            <div className="mb-8 flex flex-wrap gap-2">
                {categorias.map((c) => (
                    <span key={c.idCategoria} className="rounded-full bg-sky-100 px-3 py-1 text-sm text-sky-700">
                        {c.nombre}
                        <button onClick={() => handleEliminarCategoria(c.idCategoria)} className="ml-2" aria-label={`Eliminar ${c.nombre}`}>✕</button>
                    </span>
                ))}
            </div>

            <h1 className={estilos.titulo}>Productos</h1>
            <form onSubmit={handleProducto} className={`mb-6 flex flex-col gap-3 ${estilos.tarjeta}`}>
                <input required placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className={estilos.input} />
                <label className="flex flex-col gap-1 text-sm text-gray-600">Precio (Bs.)
                    <input type="number" required min={1} step={1} value={form.precio || ""} onChange={(e) => setForm({ ...form, precio: Number(e.target.value) })} className={estilos.input} />
                </label>
                <input required placeholder="Descripción" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className={estilos.input} />
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    {categorias.map((c) => (
                        <label key={c.idCategoria} className="flex items-center gap-1">
                            <input type="checkbox" checked={form.categorias.includes(c.idCategoria)} onChange={() => alternarCategoria(c.idCategoria)} />
                            {c.nombre}
                        </label>
                    ))}
                </div>
                <div className="flex gap-2">
                    <button type="submit" className={estilos.boton}>{idEditando ? "Guardar cambios" : "Crear producto"}</button>
                    {idEditando && <button type="button" onClick={limpiar} className={estilos.botonSecundario}>Cancelar</button>}
                </div>
            </form>
            {error && <p className={estilos.error}>{error}</p>}

            <div className="overflow-x-auto rounded-xl bg-white shadow-md">
                <table className={estilos.tabla}>
                    <thead>
                        <tr className={estilos.filaCabecera}>
                            {["Nombre", "Precio", "Descripción", "Categorías", "Acciones"].map((c) => <th key={c} className={estilos.celda}>{c}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((p) => (
                            <tr key={p.idProducto} className="border-b border-gray-100">
                                <td className={estilos.celda}>{p.nombre}</td>
                                <td className={estilos.celda}>Bs. {p.precio}</td>
                                <td className={estilos.celda}>{p.descripcion}</td>
                                <td className={estilos.celda}>
                                    {categorias.filter((c) => p.categorias.includes(c.idCategoria)).map((c) => c.nombre).join(", ")}
                                </td>
                                <td className={estilos.celda}>
                                    <div className="flex gap-2">
                                        <button onClick={() => { setForm(p); setIdEditando(p.idProducto) }} className={estilos.botonPequeno}>Editar</button>
                                        <button onClick={() => setError(eliminarProducto(p.idProducto))} className={estilos.botonPeligro}>Eliminar</button>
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

export default AdminProductos
