import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { estilos } from "../components/estilos"
import { useApp } from "../context/useApp"

// Mismos pasos que el backend: send-recovery-code → verify-code → reset-password
function PaginaRecuperarPassword() {
    const { sendRecoveryCode, verifyCode, resetPassword } = useApp()
    const [paso, setPaso] = useState<"email" | "codigo" | "password" | "listo">("email")
    const [email, setEmail] = useState("")
    const [codigo, setCodigo] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [codigoSimulado, setCodigoSimulado] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setError(null)

        if (paso === "email") {
            setCodigoSimulado(sendRecoveryCode(email))
            setPaso("codigo")
        } else if (paso === "codigo") {
            const resultado = verifyCode(email, codigo)
            if (resultado) setError(resultado)
            else setPaso("password")
        } else {
            const resultado = resetPassword(email, codigo, newPassword)
            if (resultado) setError(resultado)
            else setPaso("listo")
        }
    }

    function volverAEmpezar() {
        setPaso("email")
        setCodigo("")
        setError(null)
    }

    if (paso === "listo") {
        return (
            <div className={estilos.formAuth}>
                <p className={estilos.exito}>Contraseña restablecida correctamente</p>
                <Link to="/login" className="text-sm text-sky-700">Iniciar sesión</Link>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className={estilos.formAuth}>
            <h1 className="text-xl font-bold text-gray-900">Recuperar contraseña</h1>

            {paso === "email" && (
                <input key="email" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={estilos.input} />
            )}

            {paso === "codigo" && (
                <>
                    <p className="text-sm text-gray-600">Si el email está registrado se enviará un código de recuperación (expira en 5 minutos).</p>
                    {codigoSimulado && (
                        <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-700">Simulación del correo, tu código es: <b>{codigoSimulado}</b></p>
                    )}
                    <input key="codigo" required pattern="\d{6}" maxLength={6} placeholder="Código de 6 dígitos" value={codigo} onChange={(e) => setCodigo(e.target.value)} className={estilos.input} />
                    <button type="button" onClick={volverAEmpezar} className={estilos.botonSecundario}>Pedir otro código</button>
                </>
            )}

            {paso === "password" && (
                <input key="password" type="password" required minLength={6} maxLength={20} placeholder="Contraseña nueva" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={estilos.input} />
            )}

            {error && <p className={estilos.error}>{error}</p>}
            <button type="submit" className={estilos.boton}>Continuar</button>
        </form>
    )
}

export default PaginaRecuperarPassword
