import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { useApp } from "../context/useApp"
import type { TipoRol } from "../types/types"

// Equivalente en el front de AuthGuard + RolesGuard
function RutaProtegida({ rol, children }: { rol?: TipoRol; children: ReactNode }) {
    const { usuarioActual } = useApp()

    if (!usuarioActual) return <Navigate to="/login" replace />
    if (rol && !usuarioActual.roles.includes(rol)) {
        return <p className="py-12 text-center text-gray-500">No tienes permiso para ver esta página</p>
    }
    return children
}

export default RutaProtegida
