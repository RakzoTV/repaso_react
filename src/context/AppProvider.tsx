// Aquí vive toda la lógica "de servidor" simulada.
// Al conectar el backend se reemplaza el interior de estas funciones por
// llamadas fetch (pasarán a ser async).
import { useEffect, useRef, useState, type ReactNode } from "react"
import { datosIniciales, type Datos } from "../data/datosIniciales"
import type { Usuario } from "../types/types"
import { AppContext, type AppContextValue } from "./useApp"

const CLAVE_DATOS = "hotel-datos"
const CLAVE_SESION = "hotel-sesion"
const MAX_INTENTOS = 3
const MIN_BLOQUEO = 10
const MIN_EXPIRACION = 5

interface Recuperacion {
    email: string
    codigo: string
    expiraEn: number
    intentos: number
}

function leer<T>(clave: string, porDefecto: T): T {
    const guardado = localStorage.getItem(clave)
    return guardado ? (JSON.parse(guardado) as T) : porDefecto
}

function siguienteId<K extends string>(lista: Record<K, number>[], campo: K) {
    return Math.max(0, ...lista.map((item) => item[campo])) + 1
}

function AppProvider({ children }: { children: ReactNode }) {
    const [datos, setDatos] = useState<Datos>(() => leer(CLAVE_DATOS, datosIniciales))
    const [idSesion, setIdSesion] = useState<number | null>(() => leer<number | null>(CLAVE_SESION, null))
    const recuperacion = useRef<Recuperacion | null>(null)

    useEffect(() => {
        try {
            localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos))
        } catch {
            console.warn("No se pudo guardar: localStorage está lleno (¿imágenes muy grandes?)")
        }
    }, [datos])

    useEffect(() => {
        localStorage.setItem(CLAVE_SESION, JSON.stringify(idSesion))
    }, [idSesion])

    const usuarioActual = datos.usuarios.find((u) => u.idUsuario === idSesion) ?? null

    function actualizar(cambios: (d: Datos) => Partial<Datos>) {
        setDatos((d) => ({ ...d, ...cambios(d) }))
    }

    function actualizarUsuario(idUsuario: number, cambios: (u: Usuario) => Partial<Usuario>) {
        actualizar((d) => ({
            usuarios: d.usuarios.map((u) => (u.idUsuario === idUsuario ? { ...u, ...cambios(u) } : u)),
        }))
    }

    function buscarPorEmail(email: string) {
        return datos.usuarios.find((u) => u.email.toLowerCase() === email.toLowerCase())
    }

    function validarCodigo(email: string, codigo: string) {
        const actual = recuperacion.current
        if (!actual || actual.email !== email || actual.expiraEn < Date.now()) return "Código inválido o expirado"
        if (actual.intentos >= MAX_INTENTOS) return "Demasiados intentos. Solicite un nuevo código"
        if (actual.codigo !== codigo) {
            actual.intentos++
            return "Código inválido o expirado"
        }
        return null
    }

    const valor: AppContextValue = {
        ...datos,
        usuarioActual,

        login(email, password) {
            const usuario = buscarPorEmail(email)
            if (!usuario) return "El email no está registrado"

            if (usuario.bloqueadoHasta && usuario.bloqueadoHasta > Date.now()) {
                const minutos = Math.ceil((usuario.bloqueadoHasta - Date.now()) / 60000)
                return `Cuenta bloqueada temporalmente. Intente nuevamente en ${minutos} minutos`
            }

            if (usuario.password !== password) {
                const intentos = usuario.intentosFallidos + 1
                if (intentos >= MAX_INTENTOS) {
                    actualizarUsuario(usuario.idUsuario, () => ({ intentosFallidos: 0, bloqueadoHasta: Date.now() + MIN_BLOQUEO * 60000 }))
                    return `Superaste los ${MAX_INTENTOS} intentos. Cuenta bloqueada por ${MIN_BLOQUEO} minutos`
                }
                actualizarUsuario(usuario.idUsuario, () => ({ intentosFallidos: intentos }))
                return `Contraseña incorrecta. Te quedan ${MAX_INTENTOS - intentos} intentos`
            }

            actualizarUsuario(usuario.idUsuario, () => ({ intentosFallidos: 0, bloqueadoHasta: null }))
            setIdSesion(usuario.idUsuario)
            return null
        },

        logout() {
            setIdSesion(null)
        },

        register(username, email, password) {
            if (buscarPorEmail(email)) return "El email ya está registrado"
            actualizar((d) => ({
                usuarios: [...d.usuarios, {
                    idUsuario: siguienteId(d.usuarios, "idUsuario"),
                    username, email, password,
                    roles: [],
                    intentosFallidos: 0,
                    bloqueadoHasta: null,
                    debeCambiarPassword: false,
                }],
            }))
            return null
        },

        changePassword(passwordActual, newPassword) {
            if (!usuarioActual || usuarioActual.password !== passwordActual) return "La contraseña actual es incorrecta"
            if (passwordActual === newPassword) return "La contraseña nueva no puede ser igual a la actual"
            actualizarUsuario(usuarioActual.idUsuario, () => ({ password: newPassword, debeCambiarPassword: false }))
            return null
        },

        sendRecoveryCode(email) {
            if (!buscarPorEmail(email)) return null
            const codigo = String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
            recuperacion.current = { email, codigo, expiraEn: Date.now() + MIN_EXPIRACION * 60000, intentos: 0 }
            return codigo
        },

        verifyCode: validarCodigo,

        resetPassword(email, codigo, newPassword) {
            const error = validarCodigo(email, codigo)
            if (error) return error
            const usuario = buscarPorEmail(email)
            if (!usuario) return "Código inválido o expirado"
            actualizarUsuario(usuario.idUsuario, () => ({ password: newPassword }))
            recuperacion.current = null
            return null
        },

        resetPasswordAdmin(idUsuario) {
            const temporal = Math.random().toString(36).slice(2, 10)
            actualizarUsuario(idUsuario, () => ({ password: temporal, debeCambiarPassword: true, intentosFallidos: 0, bloqueadoHasta: null }))
            return temporal
        },

        asignarRol(idUsuario, rol) {
            actualizarUsuario(idUsuario, (u) => ({ roles: [...u.roles.filter((r) => r !== rol), rol] }))
        },

        revocarRol(idUsuario, rol) {
            actualizarUsuario(idUsuario, (u) => ({ roles: u.roles.filter((r) => r !== rol) }))
        },

        guardarHabitacion(habitacion, detalle, idHabitacion) {
            actualizar((d) => {
                const id = idHabitacion ?? siguienteId(d.habitaciones, "idHabitacion")
                const nueva = { ...habitacion, idHabitacion: id }
                const anterior = d.detalles.find((x) => x.idHabitacion === id)
                const nuevoDetalle = {
                    ...detalle,
                    idHabitacion: id,
                    idDetalleHabitacion: anterior?.idDetalleHabitacion ?? siguienteId(d.detalles, "idDetalleHabitacion"),
                }
                return {
                    habitaciones: idHabitacion
                        ? d.habitaciones.map((h) => (h.idHabitacion === id ? nueva : h))
                        : [...d.habitaciones, nueva],
                    detalles: [...d.detalles.filter((x) => x.idHabitacion !== id), nuevoDetalle],
                }
            })
        },

        eliminarHabitacion(idHabitacion) {
            if (datos.reservas.some((r) => r.idHabitacion === idHabitacion)) {
                return "No se puede eliminar: la habitación tiene reservas"
            }
            actualizar((d) => ({
                habitaciones: d.habitaciones.filter((h) => h.idHabitacion !== idHabitacion),
                detalles: d.detalles.filter((x) => x.idHabitacion !== idHabitacion),
            }))
            return null
        },

        agregarReserva(reserva) {
            actualizar((d) => ({
                reservas: [...d.reservas, { ...reserva, idReserva: siguienteId(d.reservas, "idReserva") }],
            }))
        },

        eliminarReserva(idReserva) {
            actualizar((d) => {
                const borrados = d.pedidos.filter((p) => p.idReserva === idReserva).map((p) => p.idPedido)
                return {
                    reservas: d.reservas.filter((r) => r.idReserva !== idReserva),
                    pedidos: d.pedidos.filter((p) => p.idReserva !== idReserva),
                    detallesPedido: d.detallesPedido.filter((x) => !borrados.includes(x.idPedido)),
                }
            })
        },

        guardarProducto(producto, idProducto) {
            actualizar((d) => ({
                productos: idProducto
                    ? d.productos.map((p) => (p.idProducto === idProducto ? { ...producto, idProducto } : p))
                    : [...d.productos, { ...producto, idProducto: siguienteId(d.productos, "idProducto") }],
            }))
        },

        eliminarProducto(idProducto) {
            if (datos.detallesPedido.some((x) => x.idProducto === idProducto)) {
                return "No se puede eliminar: el producto está en un pedido"
            }
            actualizar((d) => ({ productos: d.productos.filter((p) => p.idProducto !== idProducto) }))
            return null
        },

        agregarCategoria(nombre) {
            actualizar((d) => ({
                categorias: [...d.categorias, { nombre, idCategoria: siguienteId(d.categorias, "idCategoria") }],
            }))
        },

        eliminarCategoria(idCategoria) {
            actualizar((d) => ({
                categorias: d.categorias.filter((c) => c.idCategoria !== idCategoria),
                productos: d.productos.map((p) => ({ ...p, categorias: p.categorias.filter((id) => id !== idCategoria) })),
            }))
        },

        crearPedido(idReserva, items) {
            actualizar((d) => {
                const idPedido = siguienteId(d.pedidos, "idPedido")
                const primerDetalle = siguienteId(d.detallesPedido, "idDetallePedido")
                const nuevos = items.map((item, i) => ({
                    ...item,
                    idPedido,
                    idDetallePedido: primerDetalle + i,
                    precio_unitario: d.productos.find((p) => p.idProducto === item.idProducto)?.precio ?? 0,
                }))
                return {
                    pedidos: [...d.pedidos, { idPedido, idReserva, fechaPedido: new Date().toISOString(), estado: "en proceso" }],
                    detallesPedido: [...d.detallesPedido, ...nuevos],
                }
            })
        },

        cambiarEstadoPedido(idPedido, estado) {
            actualizar((d) => ({
                pedidos: d.pedidos.map((p) => (p.idPedido === idPedido ? { ...p, estado } : p)),
            }))
        },
    }

    return <AppContext.Provider value={valor}>{children}</AppContext.Provider>
}

export default AppProvider
