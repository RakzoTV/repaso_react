import { useState, type FormEvent } from "react"
import { estilos } from "../components/estilos"
import { useApp } from "../context/useApp"

function PaginaCambiarPassword() {
    const { usuarioActual, changePassword } = useApp()
    const [passwordActual, setPasswordActual] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [listo, setListo] = useState(false)

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        const resultado = changePassword(passwordActual, newPassword)
        setError(resultado)
        setListo(!resultado)
        if (!resultado) {
            setPasswordActual("")
            setNewPassword("")
        }
    }

    return (
        <form onSubmit={handleSubmit} className={estilos.formAuth}>
            <h1 className="text-xl font-bold text-gray-900">Cambiar contraseña</h1>
            {usuarioActual?.debeCambiarPassword && (
                <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-700">Debes actualizar tu contraseña antes de continuar</p>
            )}
            <input type="password" required placeholder="Contraseña actual" value={passwordActual} onChange={(e) => setPasswordActual(e.target.value)} className={estilos.input} />
            <input type="password" required minLength={6} maxLength={20} placeholder="Contraseña nueva" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={estilos.input} />
            {error && <p className={estilos.error}>{error}</p>}
            {listo && <p className={estilos.exito}>Contraseña cambiada correctamente</p>}
            <button type="submit" className={estilos.boton}>Guardar</button>
        </form>
    )
}

export default PaginaCambiarPassword
