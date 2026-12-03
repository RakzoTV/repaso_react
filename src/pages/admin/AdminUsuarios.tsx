import { useState } from "react"
import { estilos } from "../../components/estilos"
import { useApp } from "../../context/useApp"
import type { TipoRol } from "../../types/types"

const ROLES: TipoRol[] = ["ADMIN", "USUARIO"]

function AdminUsuarios() {
    const { usuarios, usuarioActual, asignarRol, revocarRol, resetPasswordAdmin } = useApp()
    const [mensaje, setMensaje] = useState<string | null>(null)

    function handleReset(idUsuario: number, username: string) {
        const temporal = resetPasswordAdmin(idUsuario)
        setMensaje(`Contraseña de ${username} restablecida a ${temporal}. Deberá cambiarla al iniciar sesión.`)
    }

    return (
        <div className={estilos.pagina}>
            <h1 className={estilos.titulo}>Usuarios y roles</h1>
            {mensaje && <p className={`mb-3 ${estilos.exito}`}>{mensaje}</p>}

            <div className="overflow-x-auto rounded-xl bg-white shadow-md">
                <table className={estilos.tabla}>
                    <thead>
                        <tr className={estilos.filaCabecera}>
                            {["ID", "Usuario", "Email", "Roles", "Estado", "Acciones"].map((c) => <th key={c} className={estilos.celda}>{c}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((u) => {
                            const soyYo = u.idUsuario === usuarioActual?.idUsuario
                            const bloqueado = u.bloqueadoHasta !== null && new Date(u.bloqueadoHasta) > new Date()
                            return (
                                <tr key={u.idUsuario} className="border-b border-gray-100">
                                    <td className={estilos.celda}>{u.idUsuario}</td>
                                    <td className={estilos.celda}>{u.username}</td>
                                    <td className={estilos.celda}>{u.email}</td>
                                    <td className={estilos.celda}>
                                        <div className="flex gap-3">
                                            {ROLES.map((rol) => (
                                                <label key={rol} className="flex items-center gap-1">
                                                    <input
                                                        type="checkbox"
                                                        checked={u.roles.includes(rol)}
                                                        disabled={soyYo && rol === "ADMIN"}
                                                        onChange={(e) => (e.target.checked ? asignarRol : revocarRol)(u.idUsuario, rol)}
                                                    />
                                                    {rol}
                                                </label>
                                            ))}
                                        </div>
                                    </td>
                                    <td className={estilos.celda}>
                                        {bloqueado ? "Bloqueado" : u.debeCambiarPassword ? "Contraseña temporal" : "Activo"}
                                    </td>
                                    <td className={estilos.celda}>
                                        <button onClick={() => handleReset(u.idUsuario, u.username)} disabled={soyYo} className={`${estilos.botonPequeno} disabled:opacity-50`}>
                                            Resetear contraseña
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AdminUsuarios
