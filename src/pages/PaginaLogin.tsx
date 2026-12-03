import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { estilos } from "../components/estilos"
import { useApp } from "../context/useApp"

function PaginaLogin() {
    const { login } = useApp()
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        const resultado = await login(email, password)
        setError(resultado)
        if (!resultado) navigate("/")
    }

    return (
        <form onSubmit={handleSubmit} className={estilos.formAuth}>
            <h1 className="text-xl font-bold text-gray-900">Iniciar sesión</h1>
            <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={estilos.input} />
            <input type="password" required placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className={estilos.input} />
            {error && <p className={estilos.error}>{error}</p>}
            <button type="submit" className={estilos.boton}>Ingresar</button>
            <Link to="/recuperar-password" className="text-sm text-sky-700">¿Olvidaste tu contraseña?</Link>
            <Link to="/registro" className="text-sm text-sky-700">Crear una cuenta</Link>
            <p className="border-t border-gray-100 pt-3 text-xs text-gray-500">
                Cuentas de prueba: admin@hotel.com / admin123 · huesped@hotel.com / huesped123
            </p>
        </form>
    )
}

export default PaginaLogin
