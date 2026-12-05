import { useState, type ChangeEvent, type FormEvent } from "react"
import { useApp } from "../context/useApp"
import { imagenDe } from "../data/imagenes"
import type { Habitacion, TipoHabitacion } from "../types/types"
import { estilos } from "./estilos"

const MAX_BYTES = 2 * 1024 * 1024
const etiqueta = "flex flex-col gap-1 text-sm text-gray-600"

// Sin habitacion = crear; con habitacion = editar
function FormularioHabitacion({ habitacion, onTerminar }: { habitacion?: Habitacion; onTerminar: () => void }) {
    const { detalles, guardarHabitacion } = useApp()
    const detalleActual = detalles.find((d) => d.idHabitacion === habitacion?.idHabitacion)

    const [form, setForm] = useState({
        nombre: habitacion?.nombre ?? "",
        tipo: habitacion?.tipo ?? ("individual" as TipoHabitacion),
        precioPorNoche: habitacion?.precioPorNoche ?? 100,
        capacidad: habitacion?.capacidad ?? 1,
        descripcion: habitacion?.descripcion ?? "",
        imagen: habitacion?.imagen ?? null,
    })
    const [detalle, setDetalle] = useState({
        tipo_cama: detalleActual?.tipo_cama ?? "",
        cantidad_camas: detalleActual?.cantidad_camas ?? 1,
        vista: detalleActual?.vista ?? "",
        tiene_wifi: detalleActual?.tiene_wifi ?? true,
    })
    const [error, setError] = useState<string | null>(null)

    // Mismas reglas que multer.config.ts
    function handleImagen(e: ChangeEvent<HTMLInputElement>) {
        const archivo = e.target.files?.[0]
        if (!archivo) return
        if (!["image/jpeg", "image/png"].includes(archivo.type) || archivo.size > MAX_BYTES) {
            setError("Solo se permiten imágenes jpg o png de hasta 2 MB")
            e.target.value = ""
            return
        }
        const lector = new FileReader()
        lector.onload = () => {
            setForm((f) => ({ ...f, imagen: lector.result as string }))
            setError(null)
        }
        lector.readAsDataURL(archivo)
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        guardarHabitacion(form, detalle, habitacion?.idHabitacion)
        onTerminar()
    }

    return (
        <form onSubmit={handleSubmit} className={`mb-6 grid gap-3 sm:grid-cols-2 ${estilos.tarjeta}`}>
            <h2 className="text-lg font-bold sm:col-span-2">{habitacion ? "Editar habitación" : "Nueva habitación"}</h2>

            <label className={etiqueta}>Nombre
                <input required minLength={3} maxLength={32} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className={estilos.input} />
            </label>
            <label className={etiqueta}>Tipo
                <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value as TipoHabitacion })} className={estilos.input}>
                    <option value="individual">Individual</option>
                    <option value="doble">Doble</option>
                    <option value="suite">Suite</option>
                </select>
            </label>
            <label className={etiqueta}>Precio por noche (Bs.)
                <input type="number" required min={0} step="0.01" value={form.precioPorNoche} onChange={(e) => setForm({ ...form, precioPorNoche: Number(e.target.value) })} className={estilos.input} />
            </label>
            <label className={etiqueta}>Capacidad
                <input type="number" required min={1} step={1} value={form.capacidad} onChange={(e) => setForm({ ...form, capacidad: Number(e.target.value) })} className={estilos.input} />
            </label>
            <label className={`sm:col-span-2 ${etiqueta}`}>Descripción
                <textarea required minLength={3} maxLength={255} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className={estilos.input} />
            </label>

            <label className={etiqueta}>Tipo de cama
                <input required maxLength={20} value={detalle.tipo_cama} onChange={(e) => setDetalle({ ...detalle, tipo_cama: e.target.value })} className={estilos.input} />
            </label>
            <label className={etiqueta}>Cantidad de camas
                <input type="number" required min={1} step={1} value={detalle.cantidad_camas} onChange={(e) => setDetalle({ ...detalle, cantidad_camas: Number(e.target.value) })} className={estilos.input} />
            </label>
            <label className={etiqueta}>Vista
                <input required value={detalle.vista} onChange={(e) => setDetalle({ ...detalle, vista: e.target.value })} className={estilos.input} />
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" checked={detalle.tiene_wifi} onChange={(e) => setDetalle({ ...detalle, tiene_wifi: e.target.checked })} />
                Tiene wifi
            </label>

            <label className={`sm:col-span-2 ${etiqueta}`}>Imagen (jpg o png, máx. 2 MB)
                <input type="file" accept="image/jpeg,image/png" onChange={handleImagen} className={estilos.input} />
            </label>
            {(form.imagen || habitacion) && (
                <img src={form.imagen ?? (habitacion && imagenDe(habitacion))} alt="Vista previa" className="h-32 rounded-md object-cover" />
            )}

            {error && <p className={`sm:col-span-2 ${estilos.error}`}>{error}</p>}
            <div className="flex gap-2 sm:col-span-2">
                <button type="submit" className={estilos.boton}>Guardar</button>
                <button type="button" onClick={onTerminar} className={estilos.botonSecundario}>Cancelar</button>
            </div>
        </form>
    )
}

export default FormularioHabitacion
